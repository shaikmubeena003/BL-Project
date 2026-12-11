import { Link } from "@tanstack/react-router";
import { Bot, ShieldCheck, Users } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/app/logo";

const points = [
  { icon: Users, text: "People and AI employees in one team view" },
  { icon: Bot, text: "Work sent to whoever is best placed to do it" },
  { icon: ShieldCheck, text: "Managers approve every sensitive AI action" },
];

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-navy p-12 text-navy-foreground lg:flex">
        <Link to="/">
          <Logo />
        </Link>
        <div>
          <p className="font-display text-3xl font-bold leading-tight">
            One platform. Human employees. AI employees. One intelligent workforce.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point.text} className="flex items-center gap-3 text-navy-muted">
                <point.icon className="size-5 shrink-0" />
                {point.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-navy-muted">Prototype workspace with sample data.</p>
      </aside>
      <main className="flex items-center justify-center bg-surface p-6">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 inline-block lg:hidden">
            <Logo />
          </Link>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-6 rounded-xl border bg-card p-6 shadow-card">{children}</div>
          <p className="mt-4 text-center text-sm text-muted-foreground">{footer}</p>
        </div>
      </main>
    </div>
  );
}
