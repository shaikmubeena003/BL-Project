import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { StatusBadge } from "@/components/app/ui";
import { clients, leadStages } from "@/data/clients";
import type { Client } from "@/data/types";
import { workers } from "@/data/workforce";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/clients")({
  head: () => ({
    meta: [
      { title: "Clients and Leads — WORKFORCE AI" },
      { name: "description", content: "Every lead and client from first contact to active account." },
      { property: "og:title", content: "Clients and Leads — WORKFORCE AI" },
      { property: "og:description", content: "Every lead and client from first contact to active account." },
    ],
  }),
  component: ClientsPage,
});

const ownerName = (ownerId: string) => workers.find((w) => w.id === ownerId)?.name ?? "Unassigned";

const columns: Column<Client>[] = [
  {
    header: "Company",
    cell: (c) => (
      <div>
        <div className="font-medium">{c.company}</div>
        <div className="text-xs text-muted-foreground">{c.contact}</div>
      </div>
    ),
  },
  { header: "Industry", cell: (c) => c.industry, className: "hidden md:table-cell" },
  { header: "Stage", cell: (c) => <StatusBadge status={c.stage} /> },
  { header: "Monthly value", cell: (c) => <span className="tabular-nums">{formatCurrency(c.value)}</span> },
  { header: "Owner", cell: (c) => ownerName(c.ownerId), className: "hidden lg:table-cell" },
  { header: "Last contact", cell: (c) => <span className="text-muted-foreground">{c.lastTouch}</span>, className: "hidden sm:table-cell" },
];

function ClientsPage() {
  return (
    <SectionPage
      title="Clients and Leads"
      description="Follow every account from first enquiry to active client."
      initialRows={clients}
      columns={columns}
      searchText={(c) => `${c.company} ${c.contact} ${c.industry}`}
      filter={{ label: "Stages", options: leadStages, value: (c) => c.stage }}
      stats={(rows) => {
        const active = rows.filter((r) => r.kind === "client");
        const open = rows.filter((r) => r.kind === "lead" && r.stage !== "Lost");
        return [
          { label: "Active clients", value: String(active.length) },
          { label: "Open leads and deals", value: String(open.length) },
          { label: "Pipeline value", value: formatCompactCurrency(open.reduce((s, r) => s + r.value, 0)) },
          { label: "Monthly recurring", value: formatCompactCurrency(active.reduce((s, r) => s + r.value, 0)) },
        ];
      }}
      add={{
        label: "Add lead",
        fields: [
          { name: "company", label: "Company", placeholder: "Redwood Analytics" },
          { name: "contact", label: "Contact person", placeholder: "Jamie Ortiz" },
          { name: "industry", label: "Industry", placeholder: "Software" },
        ],
        create: (v): Client => ({
          id: `c-${Date.now()}`,
          kind: "lead",
          company: v["company"] ?? "",
          contact: v["contact"] || "—",
          email: "contact@example.com",
          phone: "—",
          industry: v["industry"] || "—",
          source: "Website form",
          requirement: "New enquiry",
          value: 0,
          priority: "Medium",
          ownerId: "h5",
          stage: "New Lead",
          createdAt: "2026-12-10",
          lastTouch: "Today",
          timeline: [],
        }),
      }}
    />
  );
}
