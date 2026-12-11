import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Bot, Briefcase, Check, LayoutDashboard, LifeBuoy, ListChecks, Receipt, ShieldCheck, Users, Workflow } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/app/logo";
import { KindBadge, WorkerAvatar } from "@/components/app/worker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/demo-auth";

const title = "WORKFORCE AI — Human and AI employees in one workspace";
const description =
  "Hybrid workforce and client operations platform. Assign work to people or AI agents by skill, workload, priority and permissions, with manager approval for sensitive actions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const steps = [
  { title: "Work comes in", text: "A lead, a ticket, an invoice run or a project task lands in one shared queue." },
  { title: "The platform decides who does it", text: "It weighs skills, current workload, priority and permissions, then picks a person or an AI employee." },
  { title: "Managers stay in control", text: "Sensitive actions wait for approval, and every step is visible in the activity log." },
];

const modules = [
  { icon: LayoutDashboard, title: "Command Center", text: "People, AI agents, clients, tasks and revenue at a glance." },
  { icon: Users, title: "Workforce Management", text: "Skills, workload and availability for every employee." },
  { icon: Bot, title: "AI Employees", text: "Digital team members with clear roles and limits." },
  { icon: Briefcase, title: "Clients and Leads", text: "The whole customer lifecycle from enquiry to renewal." },
  { icon: ListChecks, title: "Tasks and Projects", text: "One list of work, whoever is doing it." },
  { icon: Workflow, title: "Workflow Automation", text: "Repeatable processes shared by people and AI." },
  { icon: Receipt, title: "Finance and Invoices", text: "Billing, payments and what is still owed." },
  { icon: LifeBuoy, title: "Support and Maintenance", text: "Client issues sorted and answered faster." },
  { icon: BarChart3, title: "Analytics and Reports", text: "How the business and the workforce perform." },
];

const audiences = ["IT companies", "Software development agencies", "Digital marketing agencies", "Growing service businesses"];

const routed = [
  { task: "Send December retainer invoices", name: "Ledger", kind: "ai" as const, note: "Waiting for approval" },
  { task: "Review pull request: tenant permissions", name: "Ananya Rao", kind: "human" as const, note: "Lightest workload" },
  { task: "Follow up with 8 new website leads", name: "Scout", kind: "ai" as const, note: "Routine work" },
];

function Landing() {
  // The demo session lives in the browser, so the header updates after the page loads.
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => setSignedIn(getSession() !== null), []);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#modules" className="hover:text-foreground">Platform</a>
            <a href="#who" className="hover:text-foreground">Who it's for</a>
          </nav>
          <div className="flex items-center gap-2">
            {signedIn ? (
              <Button asChild>
                <Link to="/dashboard">Open workspace</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" className="hidden sm:inline-flex">
                  <Link to="/login">Sign in</Link>
                </Button>
                <Button asChild>
                  <Link to="/signup">Get started</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="border-b bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <Badge variant="ai">Human–AI workforce orchestration</Badge>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] sm:text-5xl">
              One platform. Human employees. AI employees. <span className="text-primary">One intelligent workforce.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              WORKFORCE AI brings your people, AI digital employees, business workflows and the full client lifecycle into one workspace — and sends each task to whoever should do it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/signup">
                  Start free <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">View the demo workspace</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-raised">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Orchestration queue</span>
              <span className="text-xs text-muted-foreground">Sample data</span>
            </div>
            <ul className="mt-4 space-y-3">
              {routed.map((item) => (
                <li key={item.task} className="rounded-xl border p-3">
                  <div className="text-sm font-medium">{item.task}</div>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <WorkerAvatar name={item.name} kind={item.kind} className="size-7" />
                    <span className="text-sm">{item.name}</span>
                    <KindBadge kind={item.kind} />
                    <span className="ml-auto hidden text-xs text-muted-foreground sm:inline">{item.note}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted p-3 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 shrink-0 text-primary" />
              Sensitive actions wait for a manager before an AI employee acts.
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-bold">How orchestration works</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">The right work goes to the right worker, whether that is a person or an AI agent.</p>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border bg-card p-6 shadow-card">
              <span className="font-display text-sm font-bold text-primary">Step {index + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="modules" className="scroll-mt-20 border-y bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 className="text-3xl font-bold">Everything your operation runs on</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Nine connected areas instead of nine separate tools.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <div key={module.title} className="rounded-xl border bg-card p-5 shadow-card">
                <span className="grid size-10 place-items-center rounded-lg bg-accent text-primary">
                  <module.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{module.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="who" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Built for service businesses</h2>
            <p className="mt-2 text-muted-foreground">For teams that sell their time and expertise, and want AI to take the routine load.</p>
            <ul className="mt-6 space-y-3">
              {audiences.map((audience) => (
                <li key={audience} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-success-soft text-success">
                    <Check className="size-3.5" />
                  </span>
                  {audience}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy p-8 text-navy-foreground">
            <h3 className="text-2xl font-bold">See it with sample data</h3>
            <p className="mt-2 text-navy-muted">Open the demo workspace and try assigning work, approving an AI action and exploring every section.</p>
            <Button asChild size="lg" className="mt-6">
              <Link to="/signup">
                Create your workspace <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6">
          <Logo />
          <span>© 2026 WORKFORCE AI. Prototype with fictional data.</span>
        </div>
      </footer>
    </div>
  );
}
