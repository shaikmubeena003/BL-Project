import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-primary">
        <span className="absolute left-1.5 top-1.5 size-2.5 rounded-full bg-primary-foreground" />
        <span className="absolute bottom-1.5 right-1.5 size-2.5 rounded-[3px] bg-primary-foreground/70" />
      </span>
      {!compact && (
        <span className="font-display text-[15px] font-bold tracking-tight">
          WORKFORCE <span className="text-primary">AI</span>
        </span>
      )}
    </span>
  );
}
