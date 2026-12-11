import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { StatusBadge } from "@/components/app/ui";
import { clients } from "@/data/clients";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { workers } from "@/data/workforce";
import { formatCompactCurrency, formatDueDate } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/projects")({
  head: () => ({
    meta: [
      { title: "Projects — WORKFORCE AI" },
      { name: "description", content: "Active client projects, deadlines, budgets and delivery status." },
      { property: "og:title", content: "Projects — WORKFORCE AI" },
      { property: "og:description", content: "Active client projects, deadlines, budgets and delivery status." },
    ],
  }),
  component: ProjectsPage,
});

const clientName = (clientId: string | null) => clients.find((c) => c.id === clientId)?.company ?? "Internal";
const managerName = (managerId: string) => workers.find((w) => w.id === managerId)?.name ?? "Unassigned";

const columns: Column<Project>[] = [
  {
    header: "Project",
    cell: (p) => (
      <div>
        <div className="font-medium">{p.name}</div>
        <div className="text-xs text-muted-foreground">{clientName(p.clientId)}</div>
      </div>
    ),
  },
  { header: "Lead", cell: (p) => managerName(p.managerId), className: "hidden md:table-cell" },
  {
    header: "Progress",
    cell: (p) => (
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-20 rounded-full bg-muted">
          <div className="h-1.5 rounded-full bg-primary" style={{ width: `${p.progress}%` }} />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{p.progress}%</span>
      </div>
    ),
  },
  { header: "Budget", cell: (p) => <span className="tabular-nums">{formatCompactCurrency(p.budget)}</span>, className: "hidden lg:table-cell" },
  { header: "Deadline", cell: (p) => formatDueDate(p.deadline), className: "hidden sm:table-cell" },
  { header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
];

function ProjectsPage() {
  return (
    <SectionPage
      title="Projects"
      description="Client delivery projects, milestones, budgets and team progress."
      initialRows={projects}
      columns={columns}
      searchText={(p) => `${p.name} ${clientName(p.clientId)} ${managerName(p.managerId)}`}
      filter={{ label: "Statuses", options: ["Planning", "On Track", "At Risk", "On Hold", "Completed"], value: (p) => p.status }}
      stats={(rows) => [
        { label: "Total projects", value: String(rows.length) },
        { label: "On track", value: String(rows.filter((r) => r.status === "On Track").length) },
        { label: "At risk", value: String(rows.filter((r) => r.status === "At Risk").length) },
        { label: "Total budget", value: formatCompactCurrency(rows.reduce((s, r) => s + r.budget, 0)) },
      ]}
      add={{
        label: "New project",
        fields: [
          { name: "name", label: "Project name", placeholder: "Mobile app v2" },
          { name: "budget", label: "Budget (USD)", placeholder: "45000" },
        ],
        create: (v): Project => ({
          id: `p-${Date.now()}`,
          name: v["name"] ?? "",
          clientId: null,
          managerId: "h10",
          teamIds: ["h10"],
          startDate: "2026-12-10",
          deadline: "2027-02-28",
          budget: Number(v["budget"]) || 0,
          progress: 0,
          status: "Planning",
          description: "New project created in demo session.",
          milestones: [],
          files: [],
        }),
      }}
    />
  );
}
