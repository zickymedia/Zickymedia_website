import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { getAdminUser, isSameOriginRequest } from "@/lib/admin-auth";
import {
  CMS_DEFAULTS,
  parseCmsContent,
  type CmsKey,
} from "@/lib/site-content";
import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ key: string }> };

const requestSchema = z.object({ content: z.unknown() }).strict();
const cmsKeys = Object.keys(CMS_DEFAULTS) as CmsKey[];

export async function PUT(request: Request, { params }: RouteContext) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsedRequest = requestSchema.safeParse(payload);
  if (!parsedRequest.success) {
    return NextResponse.json({ error: "Content is required." }, { status: 400 });
  }

  const { key } = await params;
  if (!cmsKeys.includes(key as CmsKey)) {
    return NextResponse.json({ error: "Unknown content section." }, { status: 404 });
  }

  const cmsKey = key as CmsKey;
  const parsedContent = parseCmsContent(parsedRequest.data.content, cmsKey);
  if (!parsedContent.success) {
    return NextResponse.json({ error: parsedContent.error }, { status: 400 });
  }

  await prisma.$transaction([
    prisma.websiteSettings.upsert({
      where: { key: `site-content:${cmsKey}` },
      create: {
        key: `site-content:${cmsKey}`,
        value: parsedContent.data as Prisma.InputJsonValue,
      },
      update: { value: parsedContent.data as Prisma.InputJsonValue },
    }),
    prisma.auditLog.create({
      data: {
        userId: user.id,
        action: "UPDATE",
        entityType: "WebsiteContent",
        entityId: cmsKey,
        metadata: { key: cmsKey },
      },
    }),
  ]);

  const affectedPaths: Record<CmsKey, string[]> = {
    home: ["/"],
    about: ["/about"],
    why: ["/why-choose-us"],
    contact: ["/contact"],
    blog: ["/blog", "/blog/[slug]"],
    site: ["/", "/about", "/why-choose-us", "/contact", "/blog", "/blog/[slug]"],
  };
  for (const path of affectedPaths[cmsKey]) {
    revalidatePath(path, path.includes("[") ? "page" : undefined);
  }
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ success: true });
}
