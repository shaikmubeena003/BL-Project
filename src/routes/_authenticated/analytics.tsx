import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { toast } from "sonner";

import { PageHeader, Panel, StatCard } from "@/components/app/page";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { monthlyRevenue } from "@/data/finance";
import { workloadByWeek } from "@/data/operations";
import { agents } from "@/data/workforce";
import { formatCompactCurrency } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics and Reports — WORKFORCE AI" },
      { name: "description", content: "Revenue, margin and how work is shared between people and AI employees." },
      { property: "og:title", content: "Analytics and Reports — WORKFORCE AI" },
      { property: "og:description", content: "Revenue, margin and how work is shared between people and AI employees." },
    ],
  }),
  component: AnalyticsPage,
});

const profitConfig = { profit: { label: "Profit", color: "var(--chart-1)" } } satisfies ChartConfig;
const workloadConfig = {
  human: { label: "Human", color: "var(--chart-2)" },
  ai: { label: "AI employees", color: "var(--chart-1)" },
} satisfies ChartConfig;
const successConfig = { successRate: { label: "Success rate", color: "var(--chart-1)" } } satisfies ChartConfig;

function AnalyticsPage() {
  const profit = monthlyRevenue.map((m) => ({ month: m.month, profit: m.revenue - m.expenses }));
  const revenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0);
  const totalProfit = profit.reduce((s, m) => s + m.profit, 0);
  const lastWeek = workloadByWeek.at(-1);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics and Reports"
        description="How the business and the hybrid workforce are performing over the last six months."
        actions={
          <Button variant="outline" onClick={() => toast.success("Report prepared", { description: "Downloads are switched off in this prototype." })}>
            <Download /> Export report
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Revenue, 6 months" value={formatCompactCurrency(revenue)} />
        <StatCard label="Profit, 6 months" value={formatCompactCurrency(totalProfit)} />
        <StatCard label="Profit margin" value={`${Math.round((totalProfit / revenue) * 100)}%`} />
        <StatCard label="Tasks done by AI last week" value={lastWeek ? `${Math.round((lastWeek.ai / (lastWeek.ai + lastWeek.human)) * 100)}%` : "—"} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Monthly profit" description="Revenue minus expenses">
          <ChartContainer config={profitConfig} className="aspect-auto h-64 w-full">
            <LineChart data={profit} margin={{ left: 4, right: 12, top: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => formatCompactCurrency(v)} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="profit" type="monotone" stroke="var(--color-profit)" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ChartContainer>
        </Panel>

        <Panel title="Tasks completed per week" description="People compared with AI employees">
          <ChartContainer config={workloadConfig} className="aspect-auto h-64 w-full">
            <BarChart data={workloadByWeek} margin={{ left: -12, right: 4, top: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="week" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={40} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="human" stackId="a" fill="var(--color-human)" />
              <Bar dataKey="ai" stackId="a" fill="var(--color-ai)" radius={[4, 4, 0, 0]} />
              <ChartLegend content={<ChartLegendContent />} />
            </BarChart>
          </ChartContainer>
        </Panel>

        <Panel className="lg:col-span-2" title="AI employee success rate" description="Share of simulated runs finished without a person correcting them">
          <ChartContainer config={successConfig} className="aspect-auto h-56 w-full">
            <BarChart data={agents} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={56} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="successRate" fill="var(--color-successRate)" radius={4} barSize={16} />
            </BarChart>
          </ChartContainer>
        </Panel>
      </div>
    </div>
  );
}
