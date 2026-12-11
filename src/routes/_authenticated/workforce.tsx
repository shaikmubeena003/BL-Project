import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { WorkerCell } from "@/components/app/worker";
import { Badge } from "@/components/ui/badge";
import type { Worker } from "@/data/types";
import { humans } from "@/data/workforce";

export const Route = createFileRoute("/_authenticated/workforce")({
  head: () => ({
    meta: [
      { title: "Workforce Management — WORKFORCE AI" },
      { name: "description", content: "Your human employees, their skills, workload and availability." },
      { property: "og:title", content: "Workforce Management — WORKFORCE AI" },
      { property: "og:description", content: "Your human employees, their skills, workload and availability." },
    ],
  }),
  component: WorkforcePage,
});

const statusVariant = { Active: "success", Busy: "warning", "On leave": "muted", Paused: "muted", Deactivated: "muted" } as const;

const columns: Column<Worker>[] = [
  { header: "Employee", cell: (w) => <WorkerCell name={w.name} kind="human" sub={w.role} /> },
  { header: "Department", cell: (w) => w.department },
  { header: "Skills", cell: (w) => <span className="text-muted-foreground">{w.skills.join(", ")}</span>, className: "hidden lg:table-cell" },
  { header: "Location", cell: (w) => w.detail, className: "hidden md:table-cell" },
  {
    header: "Workload",
    cell: (w) => (
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-20 rounded-full bg-muted">
          <div className="h-1.5 rounded-full bg-human" style={{ width: `${Math.min(100, (w.load / w.capacity) * 100)}%` }} />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">
          {w.load}/{w.capacity}
        </span>
      </div>
    ),
  },
  { header: "Status", cell: (w) => <Badge variant={statusVariant[w.status]}>{w.status}</Badge> },
];

function WorkforcePage() {
  return (
    <SectionPage
      title="Workforce"
      description="The people on your team. AI employees have their own page."
      initialRows={humans}
      columns={columns}
      searchText={(w) => `${w.name} ${w.role} ${w.skills.join(" ")}`}
      filter={{ label: "Departments", options: [...new Set(humans.map((h) => h.department))], value: (w) => w.department }}
      stats={(rows) => [
        { label: "Employees", value: String(rows.length) },
        { label: "Available now", value: String(rows.filter((r) => r.status === "Active").length) },
        { label: "On leave", value: String(rows.filter((r) => r.status === "On leave").length) },
        { label: "Average workload", value: `${Math.round((rows.reduce((s, r) => s + r.load / r.capacity, 0) / rows.length) * 100)}%` },
      ]}
      add={{
        label: "Add employee",
        fields: [
          { name: "name", label: "Full name", placeholder: "Amara Patel" },
          { name: "role", label: "Role", placeholder: "Backend Developer" },
          { name: "department", label: "Department", placeholder: "Engineering" },
        ],
        create: (v): Worker => ({ id: `h-${Date.now()}`, kind: "human", name: v["name"] ?? "", role: v["role"] || "Team member", department: v["department"] || "Engineering", skills: [], permissions: [], status: "Active", load: 0, capacity: 8, detail: "Remote" }),
      }}
    />
  );
}
