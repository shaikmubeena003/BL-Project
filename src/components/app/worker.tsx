import { Bot } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { WorkerKind } from "@/data/types";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

// Humans are always a round initials avatar in warm amber; AI assistants are a square
// bot tile in blue. Keep both cues (shape and colour) wherever a worker is shown.

export function WorkerAvatar({ name, kind, className }: { name: string; kind: WorkerKind; className?: string }) {
  return kind === "human" ? (
    <span className={cn("grid size-8 shrink-0 place-items-center rounded-full bg-human-soft text-xs font-semibold text-human", className)}>
      {initials(name)}
    </span>
  ) : (
    <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg bg-ai-soft text-ai", className)}>
      <Bot className="size-4" />
    </span>
  );
}

export function KindBadge({ kind }: { kind: WorkerKind }) {
  return <Badge variant={kind}>{kind === "human" ? "Human" : "AI assistant"}</Badge>;
}

export function WorkerCell({ name, kind, sub }: { name: string; kind: WorkerKind; sub?: string }) {
  return (
    <div className="flex items-center gap-3">
      <WorkerAvatar name={name} kind={kind} />
      <div className="min-w-0">
        <div className="truncate font-medium text-foreground">{name}</div>
        {sub && <div className="truncate text-xs text-muted-foreground">{sub}</div>}
      </div>
    </div>
  );
}
