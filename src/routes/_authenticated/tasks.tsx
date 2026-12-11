import { createFileRoute } from "@tanstack/react-router";
import { Search, Wand2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeader, StatCard } from "@/components/app/page";
import { PriorityBadge, StatusBadge } from "@/components/app/ui";
import { WorkerCell } from "@/components/app/worker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDueDate } from "@/lib/format";
import { isTaskOpen, isTaskOverdue } from "@/lib/selectors";
import { useWorkspace } from "@/lib/workspace-store";

export const Route = createFileRoute("/_authenticated/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks and Projects — WORKFORCE AI" },
      { name: "description", content: "All client work in one list, assigned to people or AI employees." },
      { property: "og:title", content: "Tasks and Projects — WORKFORCE AI" },
      { property: "og:description", content: "All client work in one list, assigned to people or AI employees." },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  const { tasks, workers, clients, projects, autoAssign } = useWorkspace();
  const [view, setView] = useState("open");
  const [query, setQuery] = useState("");

  const clientName = (clientId: string | null) => clients.find((c) => c.id === clientId)?.company ?? "Internal";
  const projectName = (projectId: string | null) => projects.find((p) => p.id === projectId)?.name ?? "General";

  const open = tasks.filter(isTaskOpen);
  const visible = tasks.filter((t) => {
    const matchesView =
      view === "all" ||
      (view === "open" && isTaskOpen(t)) ||
      (view === "unassigned" && !t.assigneeId) ||
      (view === "overdue" && isTaskOverdue(t));
    const haystack = `${t.title} ${clientName(t.clientId)} ${projectName(t.projectId)}`.toLowerCase();
    return matchesView && haystack.includes(query.trim().toLowerCase());
  });

  const handleAssign = (taskId: string) => {
    const result = autoAssign(taskId);
    if (!result) return;
    if (!result.assignee) toast.error("Couldn't assign", { description: result.reason });
    else toast.success(`Assigned to ${result.assignee.name}${result.requiresApproval ? " — needs approval" : ""}`, { description: result.reason });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Tasks and Projects" description="All client work in one list. Auto-assign sends each task to the best person or AI employee." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Open tasks" value={String(open.length)} />
        <StatCard label="Unassigned" value={String(tasks.filter((t) => !t.assigneeId).length)} />
        <StatCard label="Overdue" value={String(tasks.filter(isTaskOverdue).length)} />
        <StatCard label="With AI employees" value={String(open.filter((t) => workers.find((w) => w.id === t.assigneeId)?.kind === "ai").length)} />
      </div>

      <section className="rounded-xl border bg-card shadow-card">
        <div className="flex flex-wrap items-center gap-3 border-b p-4">
          <Tabs value={view} onValueChange={setView}>
            <TabsList>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="unassigned">Unassigned</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative min-w-52 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks" className="pl-9" aria-label="Search tasks" />
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Assigned to</TableHead>
              <TableHead className="hidden sm:table-cell">Priority</TableHead>
              <TableHead className="hidden md:table-cell">Due</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((task) => {
              const assignee = workers.find((w) => w.id === task.assigneeId);
              const overdue = isTaskOverdue(task);
              return (
                <TableRow key={task.id}>
                  <TableCell>
                    <div className="font-medium">{task.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {clientName(task.clientId)} · {projectName(task.projectId)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {assignee ? (
                      <WorkerCell name={assignee.name} kind={assignee.kind} sub={assignee.kind === "ai" ? "AI assistant" : "Human"} />
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleAssign(task.id)}>
                        <Wand2 /> Auto-assign
                      </Button>
                    )}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <PriorityBadge priority={task.priority} />
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className={overdue ? "font-medium text-destructive" : "text-muted-foreground"}>{formatDueDate(task.dueDate)}</span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={task.awaitingApproval ? "Waiting for approval" : task.status} />
                  </TableCell>
                </TableRow>
              );
            })}
            {visible.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  No tasks here.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
