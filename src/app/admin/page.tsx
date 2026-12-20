import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminHeader } from "@/components/admin-header";
import { getAdminUser } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { getCmsContent } from "@/lib/site-content";

const modules = [
  { label: "Overview", href: "/admin" },
  { label: "Content", href: "/admin/content" },
  { label: "Blog", href: "/admin/content?section=blog" },
  { label: "Enquiries", href: "/admin/leads" },
];

export default function AdminDashboard() {
  return <Suspense fallback={<div className="admin-loading">Loading dashboard...</div>}><AdminDashboardContent /></Suspense>;
}

async function AdminDashboardContent() {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  const [totalLeads, newLeads, blogContent, recentLeads] = await Promise.all([
    prisma.contactLead.count(),
    prisma.contactLead.count({ where: { status: "NEW" } }),
    getCmsContent("blog"),
    prisma.contactLead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return (
    <main className="admin-shell" style={{ display: "grid", gridTemplateColumns: "248px 1fr", minHeight: "100vh", background: "#f6f6f7" }}>
      <aside className="admin-sidebar" style={{ background: "#191919", color: "white", padding: 24 }}>
        <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900 }}>
          <Image className="brand-mark" src="/zicky-logo.png" alt="" width={40} height={40} />
          Zicky CMS
        </Link>
        <nav className="admin-nav" style={{ display: "grid", gap: 5, marginTop: 32 }}>{modules.map((item) => <Link key={item.label} href={item.href} style={{ borderRadius: 8, padding: "9px 10px", color: "#d3d3d6", fontSize: 14 }}>{item.label}</Link>)}</nav>
      </aside>
      <section>
        <AdminHeader title="Dashboard" />
        <div className="admin-content" style={{ padding: 32 }}>
          <h1 style={{ margin: "0 0 8px", fontSize: 36 }}>Good to see you, {user.name}.</h1><p style={{ color: "#66666b", marginBottom: 28 }}>Website overview</p>
          <div className="admin-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 16 }}>
            {[["Total enquiries", totalLeads], ["New enquiries", newLeads], ["Blog articles", blogContent.posts.length], ["Account", user.role.replaceAll("_", " ")]].map(([label, value]) => <article key={label} style={{ border: "1px solid #e3e3e5", borderRadius: 16, background: "white", padding: 20 }}><span style={{ color: "#66666b", fontSize: 13 }}>{label}</span><strong style={{ display: "block", marginTop: 10, fontSize: 24 }}>{value}</strong></article>)}
          </div>
          <section className="admin-recent-leads">
            <div className="admin-section-heading"><div><h2>Recent enquiries</h2><p>Latest messages submitted through the website.</p></div><Link className="button button-primary" href="/admin/leads">View all enquiries</Link></div>
            {recentLeads.length === 0 ? <p className="admin-empty">No enquiries yet. New website submissions will appear here.</p> : (
              <div className="admin-recent-list">
                {recentLeads.map((lead) => <article key={lead.id}>
                  <div><strong>{lead.name}</strong><a href={`mailto:${lead.email}`}>{lead.email}</a><p>{lead.message}</p></div>
                  <div className="admin-recent-meta"><span className={`admin-status admin-status-${lead.status.toLowerCase()}`}>{lead.status}</span><time dateTime={lead.createdAt.toISOString()}>{lead.createdAt.toLocaleDateString()}</time></div>
                </article>)}
              </div>
            )}
          </section>
          <div className="admin-quick-actions">
            <Link href="/admin/content">Manage website content</Link>
            <Link href="/admin/leads">Manage enquiries</Link>
            <Link href="/">View website</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
