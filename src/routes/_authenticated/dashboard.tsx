import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Bot, Briefcase, Check, ListChecks, Sparkles, Users, Wand2, X } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { toast } from "sonner";

import { PageHeader, Panel, StatCard } from "@/components/app/page";
import { PriorityBadge } from "@/components/app/ui";
import { KindBadge, WorkerAvatar } from "@/components/app/worker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { pipelineStages } from "@/data/clients";
import { monthlyRevenue } from "@/data/finance";
import { workloadByWeek } from "@/data/operations";
import { formatCompactCurrency, formatCurrency, formatDueDate } from "@/lib/format";
import { isTaskOpen, isTaskOverdue } from "@/lib/selectors";
import { useWorkspace } from "@/lib/workspace-store";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Command Center — WORKFORCE AI" },
      { name: "description", content: "Live view of your human and AI workforce, clients, tasks, revenue and approvals." },
      { property: "og:title", content: "Command Center — WORKFORCE AI" },
      { property: "og:description", content: "Live view of your human and AI workforce, clients, tasks, revenue and approvals." },
    ],
  }),
  component: Dashboard,
});

const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  expenses: { label: "Expenses", color: "var(--chart-5)" },
} satisfies ChartConfig;

const workloadConfig = {
  human: { label: "Human", color: "var(--chart-2)" },
  ai: { label: "AI employees", color: "var(--chart-1)" },
} satisfies ChartConfig;

const riskVariant = { High: "danger", Medium: "warning", Low: "muted" } as const;

function Dashboard() {
  const { session } = Route.useRouteContext();
  const { workers, tasks, clients, approvals, activities, autoAssign, resolveApproval, simulateAgentAction } = useWorkspace();

  const humans = workers.filter((w) => w.kind === "human");
  const activeAgents = workers.filter((w) => w.kind === "ai" && w.status !== "Paused" && w.status !== "Deactivated");
  const activeClients = clients.filter((c) => c.kind === "client");
  const openTasks = tasks.filter(isTaskOpen);
  const overdue = openTasks.filter(isTaskOverdue);
  const queue = tasks.filter((t) => !t.assigneeId && isTaskOpen(t));
  const pendingApprovals = approvals.filter((a) => a.status === "Pending");

  const latest = monthlyRevenue.at(-1);
  const previous = monthlyRevenue.at(-2);
  const growth = latest && previous ? Math.round(((latest.revenue - previous.revenue) / previous.revenue) * 100) : 0;

  const pipeline = pipelineStages.map((stage) => {
    const inStage = clients.filter((c) => c.stage === stage);
    return { stage, count: inStage.length, value: inStage.reduce((sum, c) => sum + c.value, 0) };
  });
  const maxStageValue = Math.max(...pipeline.map((p) => p.value), 1);

  const humanLoad = humans.reduce((sum, w) => sum + w.load, 0);
  const aiLoad = workers.filter((w) => w.kind === "ai").reduce((sum, w) => sum + w.load, 0);
  const aiShare = Math.round((aiLoad / (humanLoad + aiLoad)) * 100);

  const handleAssign = (taskId: string) => {
    const result = autoAssign(taskId);
    if (!result) return;
    if (!result.assignee) toast.error("Couldn't assign", { description: result.reason });
    else
      toast.success(`Assigned to ${result.assignee.name}${result.requiresApproval ? " — needs approval" : ""}`, {
        description: result.reason,
      });
  };

  const handleSimulate = () => {
    const entry = simulateAgentAction();
    if (entry) toast(`${entry.actorName} ${entry.text}`, { description: "Simulated AI action" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Command Center"
        description={`Good to see you, ${session.name.split(" ")[0]}. Here is how your people and AI employees are doing today.`}
        actions={
          <Button variant="outline" onClick={handleSimulate}>
            <Sparkles /> Simulate AI action
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Total employees" value={String(humans.length)} hint={`${humans.filter((h) => h.status === "On leave").length} on leave`} icon={Users} tone="human" />
        <StatCard label="Active AI agents" value={String(activeAgents.length)} hint={`${workers.filter((w) => w.kind === "ai").length - activeAgents.length} paused`} icon={Bot} tone="ai" />
        <StatCard label="Active clients" value={String(activeClients.length)} hint={`${formatCompactCurrency(activeClients.reduce((s, c) => s + c.value, 0))} monthly`} icon={Briefcase} />
        <StatCard label="Pending tasks" value={String(openTasks.length)} hint={`${queue.length} not yet assigned`} icon={ListChecks} tone="warning" />
        <StatCard label="Overdue tasks" value={String(overdue.length)} hint="Past their due date" icon={AlertTriangle} tone="danger" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Revenue overview"
          description="Last six months"
          action={
            <div className="text-right">
              <div className="font-display text-xl font-bold">{latest ? formatCurrency(latest.revenue) : "—"}</div>
              <div className="text-xs text-success">+{growth}% vs last month</div>
            </div>
          }
        >
          <ChartContainer config={revenueConfig} className="aspect-auto h-64 w-full">
            <AreaChart data={monthlyRevenue} margin={{ left: 4, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => formatCompactCurrency(v)} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area dataKey="expenses" type="monotone" stroke="var(--color-expenses)" fill="var(--color-expenses)" fillOpacity={0.08} strokeWidth={2} />
              <Area dataKey="revenue" type="monotone" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.12} strokeWidth={2} />
              <ChartLegend content={<ChartLegendContent />} />
            </AreaChart>
          </ChartContainer>
        </Panel>

        <Panel title="Human vs AI workload" description={`AI employees hold ${aiShare}% of open work`}>
          <ChartContainer config={workloadConfig} className="aspect-auto h-64 w-full">
            <BarChart data={workloadByWeek} margin={{ left: -12, right: 4, top: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="week" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={40} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="human" fill="var(--color-human)" radius={4} />
              <Bar dataKey="ai" fill="var(--color-ai)" radius={4} />
              <ChartLegend content={<ChartLegendContent />} />
            </BarChart>
          </ChartContainer>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Orchestration queue"
          description="Unassigned work. Auto-assign picks a person or an AI employee by skill, workload, priority and permissions."
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/tasks">All tasks</Link>
            </Button>
          }
        >
          {queue.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">Everything is assigned.</p>
          ) : (
            <ul className="divide-y">
              {queue.map((task) => (
                <li key={task.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{task.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{clients.find((c) => c.id === task.clientId)?.company ?? "Internal"}</span>
                      <span>·</span>
                      <span>Due {formatDueDate(task.dueDate)}</span>
                      <PriorityBadge priority={task.priority} />
                      {task.sensitive && <Badge variant="outline">Sensitive</Badge>}
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => handleAssign(task.id)}>
                    <Wand2 /> Auto-assign
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Pending approvals" description="AI employees wait for you on sensitive actions" className="scroll-mt-20" >
          <div id="approvals" />
          {pendingApprovals.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">Nothing is waiting for you.</p>
          ) : (
            <ul className="space-y-4">
              {pendingApprovals.map((approval) => (
                <li key={approval.id} className="rounded-lg border p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-medium">{approval.title}</div>
                    <Badge variant={riskVariant[approval.risk]} className="shrink-0 whitespace-nowrap">{approval.risk} risk</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{approval.detail}</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" onClick={() => { resolveApproval(approval.id, true); toast.success("Approved"); }}>
                      <Check /> Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => { resolveApproval(approval.id, false); toast("Declined"); }}>
                      <X /> Decline
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Client pipeline"
          description={`${formatCompactCurrency(pipeline.reduce((s, p) => s + p.value, 0))} in open deals`}
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/clients">View all</Link>
            </Button>
          }
        >
          <ul className="space-y-4">
            {pipeline.map((stage) => (
              <li key={stage.stage}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">
                    {stage.stage} <span className="font-normal text-muted-foreground">· {stage.count}</span>
                  </span>
                  <span className="tabular-nums text-muted-foreground">{formatCurrency(stage.value)}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${(stage.value / maxStageValue) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="xl:col-span-2" title="Recent activity" description="What people and AI employees just did">
          <ul className="space-y-4">
            {activities.slice(0, 7).map((activity) => (
              <li key={activity.id} className="flex items-start gap-3">
                <WorkerAvatar name={activity.actorName} kind={activity.actorKind} />
                <div className="min-w-0 flex-1 text-sm">
                  <p>
                    <span className="font-medium">{activity.actorName}</span> <span className="text-muted-foreground">{activity.text}</span>
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <KindBadge kind={activity.actorKind} />
                    {activity.simulated && <span>Simulated</span>}
                    <span>{activity.time}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
