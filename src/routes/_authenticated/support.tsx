import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { PriorityBadge, StatusBadge } from "@/components/app/ui";
import { WorkerCell } from "@/components/app/worker";
import { clients } from "@/data/clients";
import { tickets } from "@/data/support";
import type { Ticket } from "@/data/types";
import { workers } from "@/data/workforce";

export const Route = createFileRoute("/_authenticated/support")({
  head: () => ({
    meta: [
      { title: "Support and Maintenance — WORKFORCE AI" },
      { name: "description", content: "Client support tickets handled by people and AI employees together." },
      { property: "og:title", content: "Support and Maintenance — WORKFORCE AI" },
      { property: "og:description", content: "Client support tickets handled by people and AI employees together." },
    ],
  }),
  component: SupportPage,
});

const clientName = (clientId: string) => clients.find((c) => c.id === clientId)?.company ?? clientId;
const assigneeFor = (assigneeId: string | null) => workers.find((w) => w.id === assigneeId);

const columns: Column<Ticket>[] = [
  {
    header: "Ticket",
    cell: (t) => (
      <div>
        <div className="font-medium">{t.subject}</div>
        <div className="text-xs text-muted-foreground">
          {t.id} · {clientName(t.clientId)}
        </div>
      </div>
    ),
  },
  { header: "Priority", cell: (t) => <PriorityBadge priority={t.priority} /> },
  {
    header: "Handled by",
    cell: (t) => {
      const worker = assigneeFor(t.assigneeId);
      return worker ? (
        <WorkerCell name={worker.name} kind={worker.kind} sub={worker.kind === "ai" ? "AI assistant" : "Human"} />
      ) : (
        <span className="text-xs text-muted-foreground">Unassigned</span>
      );
    },
    className: "hidden md:table-cell",
  },
  { header: "Opened", cell: (t) => t.created, className: "hidden sm:table-cell" },
  { header: "Status", cell: (t) => <StatusBadge status={t.status} /> },
];

function SupportPage() {
  return (
    <SectionPage
      title="Support and Maintenance"
      description="Client issues after delivery. AI employees sort and answer the routine ones; people take the rest."
      initialRows={tickets}
      columns={columns}
      searchText={(t) => `${t.id} ${t.subject} ${clientName(t.clientId)}`}
      filter={{ label: "Statuses", options: ["Open", "In Progress", "Waiting for Customer", "Resolved", "Closed"], value: (t) => t.status }}
      stats={(rows) => [
        { label: "Open tickets", value: String(rows.filter((r) => r.status !== "Resolved" && r.status !== "Closed").length) },
        { label: "Critical or high", value: String(rows.filter((r) => r.status !== "Resolved" && r.status !== "Closed" && (r.priority === "Critical" || r.priority === "High")).length) },
        { label: "Assigned to AI", value: String(rows.filter((r) => assigneeFor(r.assigneeId)?.kind === "ai").length) },
        { label: "Resolved", value: String(rows.filter((r) => r.status === "Resolved" || r.status === "Closed").length) },
      ]}
      add={{
        label: "New ticket",
        fields: [
          { name: "subject", label: "Subject", placeholder: "Export button does nothing" },
          { name: "description", label: "Details", placeholder: "Describe what happened" },
        ],
        create: (v): Ticket => ({
          id: `SUP-${319 + Math.floor(Math.random() * 600)}`,
          subject: v["subject"] ?? "",
          clientId: clients[0]?.id ?? "c1",
          description: v["description"] || "",
          category: "How-to question",
          priority: "Medium",
          assigneeId: "a3",
          created: "2026-12-10",
          responseDue: "2026-12-11",
          due: "2026-12-13",
          status: "Open",
          messages: [],
        }),
      }}
    />
  );
}
