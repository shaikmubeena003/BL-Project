import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { WorkerCell } from "@/components/app/worker";
import { Badge } from "@/components/ui/badge";
import type { Worker } from "@/data/types";
import { agents } from "@/data/workforce";

export const Route = createFileRoute("/_authenticated/ai-employees")({
  head: () => ({
    meta: [
      { title: "AI Employees — WORKFORCE AI" },
      { name: "description", content: "Your AI employees, what each one handles and how reliably it works." },
      { property: "og:title", content: "AI Employees — WORKFORCE AI" },
      { property: "og:description", content: "Your AI employees, what each one handles and how reliably it works." },
    ],
  }),
  component: AiEmployeesPage,
});

const columns: Column<Worker>[] = [
  { header: "AI employee", cell: (w) => <WorkerCell name={w.name} kind="ai" sub={w.role} /> },
  { header: "What it does", cell: (w) => <span className="text-muted-foreground">{w.detail}</span>, className: "hidden md:table-cell" },
  { header: "Team", cell: (w) => w.department },
  { header: "Open tasks", cell: (w) => <span className="tabular-nums">{w.load} of {w.capacity}</span> },
  { header: "Success rate", cell: (w) => <span className="tabular-nums">{w.successRate ?? "—"}%</span> },
  { header: "Status", cell: (w) => <Badge variant={w.status === "Paused" ? "muted" : "success"}>{w.status === "Paused" ? "Paused" : "Running"}</Badge> },
];

function AiEmployeesPage() {
  return (
    <SectionPage
      title="AI Employees"
      description="Digital team members that take on routine work. Their actions here are simulated for the prototype."
      initialRows={agents}
      columns={columns}
      searchText={(w) => `${w.name} ${w.role} ${w.detail}`}
      filter={{ label: "Teams", options: [...new Set(agents.map((a) => a.department))], value: (w) => w.department }}
      stats={(rows) => [
        { label: "AI employees", value: String(rows.length) },
        { label: "Running", value: String(rows.filter((r) => r.status !== "Paused").length) },
        { label: "Open tasks", value: String(rows.reduce((s, r) => s + r.load, 0)) },
        { label: "Average success rate", value: `${Math.round(rows.reduce((s, r) => s + (r.successRate ?? 0), 0) / rows.length)}%` },
      ]}
      add={{
        label: "Add AI employee",
        fields: [
          { name: "name", label: "Name", placeholder: "Relay" },
          { name: "role", label: "Role", placeholder: "Onboarding Agent" },
          { name: "detail", label: "What it does", placeholder: "Sends welcome packs to new clients" },
        ],
        create: (v): Worker => ({ id: `a-${Date.now()}`, kind: "ai", name: v["name"] ?? "", role: v["role"] || "AI agent", department: "Delivery", skills: [], permissions: [], status: "Paused", load: 0, capacity: 20, detail: v["detail"] || "Not set up yet", successRate: 0 }),
      }}
    />
  );
}
