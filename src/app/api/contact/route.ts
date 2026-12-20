import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(120).optional(),
  service: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10).max(3000),
});

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const parsed = schema.safeParse(Object.fromEntries(form.entries()));
    if (!parsed.success) {
      return NextResponse.redirect(new URL("/contact?status=invalid", request.url), 303);
    }
    await prisma.contactLead.create({ data: parsed.data });
  } catch (error) {
    console.error("Failed to save contact enquiry.", error);
    return NextResponse.redirect(new URL("/contact?status=error", request.url), 303);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/leads");

  return NextResponse.redirect(new URL("/contact?status=sent", request.url), 303);
}
