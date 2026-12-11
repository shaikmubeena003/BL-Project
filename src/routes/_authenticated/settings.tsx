import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader, Panel } from "@/components/app/page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — WORKFORCE AI" },
      { name: "description", content: "Workspace details and the rules that decide what AI employees may do alone." },
      { property: "og:title", content: "Settings — WORKFORCE AI" },
      { property: "og:description", content: "Workspace details and the rules that decide what AI employees may do alone." },
    ],
  }),
  component: SettingsPage,
});

const rules = [
  { id: "approve-sensitive", label: "Manager approval for sensitive AI actions", hint: "Invoices, refunds, deployments and pricing replies wait for a person.", on: true },
  { id: "prefer-ai", label: "Send routine work to AI employees first", hint: "People only get routine work when no AI employee is free.", on: true },
  { id: "client-contact", label: "Let AI employees email clients directly", hint: "When off, every outgoing message is drafted for review.", on: false },
  { id: "digest", label: "Daily summary email for managers", hint: "A morning recap of what people and AI employees did.", on: true },
];

function SettingsPage() {
  const { session } = Route.useRouteContext();
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() => Object.fromEntries(rules.map((r) => [r.id, r.on])));

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Workspace details saved", { description: "Kept for this demo session only." });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Workspace details and the rules that decide what AI employees may do on their own." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Workspace">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="company">Company name</Label>
              <Input id="company" defaultValue={session.company} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="owner">Workspace owner</Label>
              <Input id="owner" defaultValue={session.name} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Contact email</Label>
              <Input id="email" type="email" defaultValue={session.email} />
            </div>
            <Button type="submit">Save changes</Button>
          </form>
        </Panel>

        <Panel title="Orchestration rules" description="How work is shared between people and AI employees">
          <ul className="divide-y">
            {rules.map((rule) => (
              <li key={rule.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div>
                  <Label htmlFor={rule.id} className="font-medium">
                    {rule.label}
                  </Label>
                  <p className="mt-0.5 text-sm text-muted-foreground">{rule.hint}</p>
                </div>
                <Switch
                  id={rule.id}
                  checked={enabled[rule.id] ?? false}
                  onCheckedChange={(checked) => {
                    setEnabled((current) => ({ ...current, [rule.id]: checked }));
                    toast(`${rule.label}: ${checked ? "on" : "off"}`);
                  }}
                />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
