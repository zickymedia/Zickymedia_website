"use client";

import { useMemo, useState } from "react";

export type AdminLead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  status: string;
  createdAt: string;
};

const statuses = ["NEW", "CONTACTED", "QUALIFIED", "CLOSED"] as const;
type LeadStatus = (typeof statuses)[number];

export function AdminLeadsTable({ initialLeads }: { initialLeads: AdminLead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const visibleLeads = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus = filter === "ALL" || lead.status === filter;
      const matchesSearch =
        !query ||
        [lead.name, lead.email, lead.company ?? "", lead.service ?? ""]
          .some((value) => value.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
  }, [filter, leads, search]);

  async function updateStatus(id: string, status: LeadStatus) {
    setError("");
    try {
      const response = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error ?? "Could not update enquiry.");
      }
      setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update enquiry.");
    }
  }

  async function deleteLead(id: string) {
    if (!window.confirm("Delete this enquiry? This cannot be undone.")) return;
    setError("");
    try {
      const response = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error ?? "Could not delete enquiry.");
      }
      setLeads((current) => current.filter((lead) => lead.id !== id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete enquiry.");
    }
  }

  return (
    <section className="admin-leads">
      <div className="admin-lead-tools">
        <label>
          <span className="sr-only">Search enquiries</span>
          <input
            type="search"
            placeholder="Search name, email or company"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Filter by status</span>
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="ALL">All statuses</option>
            {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </label>
      </div>
      {error && <p className="admin-form-error" role="alert">{error}</p>}
      {visibleLeads.length === 0 ? (
        <p className="admin-empty">No enquiries match your search.</p>
      ) : (
        <div className="admin-lead-list">
          {visibleLeads.map((lead) => (
            <article className="admin-lead-card" key={lead.id}>
              <div className="admin-lead-card-top">
                <div>
                  <h2>{lead.name}</h2>
                  <a href={`mailto:${lead.email}`}>{lead.email}</a>
                  {lead.company && <p>{lead.company}</p>}
                </div>
                <time dateTime={lead.createdAt}>
                  {new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(lead.createdAt))}
                </time>
              </div>
              <dl className="admin-lead-details">
                {lead.phone && <div><dt>Phone</dt><dd><a href={`tel:${lead.phone}`}>{lead.phone}</a></dd></div>}
                {lead.service && <div><dt>Service</dt><dd>{lead.service}</dd></div>}
              </dl>
              <p className="admin-lead-message">{lead.message}</p>
              <div className="admin-lead-actions">
                <label>
                  <span>Status</span>
                  <select
                    value={statuses.includes(lead.status as LeadStatus) ? lead.status : "NEW"}
                    onChange={(event) => updateStatus(lead.id, event.target.value as LeadStatus)}
                  >
                    {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>
                <button className="admin-delete-button" type="button" onClick={() => deleteLead(lead.id)}>
                  Delete enquiry
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
