import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminContentEditor } from "@/components/admin-content-editor";
import { AdminHeader } from "@/components/admin-header";
import { getAdminUser } from "@/lib/admin-auth";
import { getCmsContent } from "@/lib/site-content";

type AdminContentPageProps = {
  searchParams: Promise<{ section?: string }>;
};

export default function AdminContentPage({ searchParams }: AdminContentPageProps) {
  return (
    <Suspense fallback={<div className="admin-loading">Loading site content...</div>}>
      <AdminContentPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminContentPageContent({ searchParams }: AdminContentPageProps) {
  if (!(await getAdminUser())) redirect("/admin/login");
  const { section } = await searchParams;

  const [site, home, about, why, contact, blog] = await Promise.all([
    getCmsContent("site"),
    getCmsContent("home"),
    getCmsContent("about"),
    getCmsContent("why"),
    getCmsContent("contact"),
    getCmsContent("blog"),
  ]);
  const initialSection = section === "blog" ? "blog" : "home";

  return (
    <main className="admin-page">
      <AdminHeader title="Site content" />
      <div className="admin-leads-content">
        <AdminContentEditor
          key={initialSection}
          initialContent={{ site, home, about, why, contact, blog }}
          initialSection={initialSection}
        />
      </div>
    </main>
  );
}
