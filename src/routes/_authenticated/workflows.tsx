import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { StatusBadge } from "@/components/app/ui";
import type { Workflow } from "@/data/types";
import { workflows } from "@/data/workflows";

export const Route = createFileRoute("/_authenticated/workflows")({
  head: () => ({
    meta: [
      { title: "Workflow Automation — WORKFORCE AI" },
      { name: "description", content: "Repeatable business workflows shared between people and AI employees." },
      { property: "og:title", content: "Workflow Automation — WORKFORCE AI" },
      { property: "og:description", content: "Repeatable business workflows shared between people and AI employees." },
    ],
  }),
  component: WorkflowsPage,
});

const columns: Column<Workflow>[] = [
  { header: "Workflow", cell: (w) => <span className="font-medium">{w.name}</span> },
  { header: "Starts when", cell: (w) => <span className="text-muted-foreground">{w.trigger}</span> },
  { header: "Steps", cell: (w) => w.steps.length, className: "hidden sm:table-cell" },
  { header: "Last run", cell: (w) => w.lastRun ?? "Never", className: "hidden md:table-cell" },
  { header: "Owner", cell: (w) => w.createdBy, className: "hidden md:table-cell" },
  { header: "Status", cell: (w) => <StatusBadge status={w.status} /> },
];

function WorkflowsPage() {
  return (
    <SectionPage
      title="Workflow Automation"
      description="Repeatable processes that hand work between people and AI employees. Runs are simulated."
      initialRows={workflows}
      columns={columns}
      searchText={(w) => `${w.name} ${w.trigger} ${w.createdBy}`}
      filter={{ label: "Statuses", options: ["Active", "Paused", "Draft"], value: (w) => w.status }}
      stats={(rows) => [
        { label: "Workflows", value: String(rows.length) },
        { label: "Active", value: String(rows.filter((r) => r.status === "Active").length) },
        { label: "Paused", value: String(rows.filter((r) => r.status === "Paused").length) },
        { label: "Drafts", value: String(rows.filter((r) => r.status === "Draft").length) },
      ]}
      add={{
        label: "New workflow",
        fields: [
          { name: "name", label: "Name", placeholder: "Proposal follow-up" },
          { name: "trigger", label: "Starts when", placeholder: "Proposal sent 3 days ago" },
        ],
        create: (v): Workflow => ({
          id: `w-${Date.now()}`,
          name: v["name"] ?? "",
          description: "Custom workflow",
          trigger: v["trigger"] || "Started manually",
          steps: [{ id: `s-${Date.now()}`, type: "Trigger", title: v["trigger"] || "Started manually" }],
          status: "Draft",
          createdBy: "You",
          lastRun: null,
        }),
      }}
    />
  );
}
