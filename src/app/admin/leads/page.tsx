import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminHeader } from "@/components/admin-header";
import { AdminLeadsTable } from "@/components/admin-leads-table";
import { getAdminUser } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export default function AdminLeadsPage() {
  return <Suspense fallback={<div className="admin-loading">Loading enquiries...</div>}><AdminLeadsContent /></Suspense>;
}

async function AdminLeadsContent() {
  if (!(await getAdminUser())) redirect("/admin/login");

  const leads = await prisma.contactLead.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <main className="admin-page">
      <AdminHeader title="Enquiries" />
      <div className="admin-leads-content">
        <div className="admin-section-heading">
          <div>
            <p className="eyebrow">Website leads</p>
            <h1>Enquiries</h1>
            <p>Review and manage contact form submissions.</p>
          </div>
          <span>{leads.length} shown</span>
        </div>
        <AdminLeadsTable initialLeads={leads.map((lead) => ({
          ...lead,
          createdAt: lead.createdAt.toISOString(),
        }))} />
      </div>
    </main>
  );
}
