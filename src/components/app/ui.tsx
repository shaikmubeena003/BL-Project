import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, FlaskConical, Search, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Priority } from "@/data/types";
import { cn } from "@/lib/utils";

// Small building blocks shared by every module so labels, colours and dialogs stay consistent.

type Tone = NonNullable<BadgeProps["variant"]>;

/** One colour per meaning, for every status word used in the app. */
const statusTone: Record<string, Tone> = {
  // good / finished
  Completed: "success", Done: "success", Paid: "success", Resolved: "success", Active: "success", Won: "success", Approved: "success", "On Track": "success", Complete: "success", Accepted: "success", Success: "success",
  // in motion
  "In Progress": "ai", "In progress": "ai", Running: "ai", Sent: "ai", Contacted: "ai", "Meeting Scheduled": "ai", "Proposal Sent": "ai", Scheduled: "ai", Qualified: "teal", "In Review": "teal", Negotiation: "teal", Planning: "teal", Upcoming: "teal",
  // waiting on someone
  "Waiting for approval": "warning", "Awaiting approval": "warning", Pending: "warning", "Waiting for Customer": "warning", "Partially Paid": "warning", "At Risk": "warning", Busy: "warning", "On leave": "warning", "On Hold": "warning", Paused: "warning", Delayed: "warning",
  // needs attention
  Overdue: "danger", Blocked: "danger", Failed: "danger", Rejected: "danger", Lost: "danger", Expired: "danger",
  // neutral
  "To Do": "muted", Open: "muted", Draft: "muted", "New Lead": "muted", Closed: "muted", Cancelled: "muted", Deactivated: "muted", "Not started": "muted",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <Badge variant={statusTone[status] ?? "muted"} className={className}>
      {status}
    </Badge>
  );
}

const priorityDot: Record<Priority, string> = { Low: "bg-muted-foreground/50", Medium: "bg-primary", High: "bg-warning", Critical: "bg-destructive" };

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-foreground">
      <span className={cn("size-2 rounded-full", priorityDot[priority])} aria-hidden />
      {priority}
    </span>
  );
}

/** Marks anything an AI assistant, integration or payment "did" — nothing in the prototype is real. */
export function SimulatedTag({ label = "Simulated" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-dashed px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
      <FlaskConical className="size-3" /> {label}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, description, action }: { icon?: LucideIcon; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
      {Icon && (
        <span className="grid size-10 place-items-center rounded-full bg-muted text-muted-foreground">
          <Icon className="size-5" />
        </span>
      )}
      <p className="font-medium text-foreground">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

/** Label + control + inline validation message. */
export function Field({ label, htmlFor, error, hint, required, children, className }: { label: string; htmlFor?: string; error?: string | undefined; hint?: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      {children}
      {error ? <p className="text-xs font-medium text-destructive">{error}</p> : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

/** Titled group inside a longer form. */
export function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-foreground">{title}</legend>
      {description && <p className="!mt-0.5 text-xs text-muted-foreground">{description}</p>}
      {children}
    </fieldset>
  );
}

export function SearchInput({ value, onChange, placeholder, className }: { value: string; onChange: (value: string) => void; placeholder: string; className?: string }) {
  return (
    <div className={cn("relative min-w-0 flex-1 sm:min-w-52", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="pl-9" />
    </div>
  );
}

/** Dropdown filter with an "All …" first option. `value` is "all" when nothing is picked. */
export function FilterSelect({ label, value, onChange, options, className }: { label: string; value: string; onChange: (value: string) => void; options: (string | { value: string; label: string })[]; className?: string }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={cn("w-full sm:w-44", className)} aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All {label.toLowerCase()}</SelectItem>
        {options.map((option) => {
          const item = typeof option === "string" ? { value: option, label: option } : option;
          return (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

/** Search stays visible; extra filters fold away behind a "Filters" button. */
export function Toolbar({ search, filters, activeFilters = 0, onClear, children }: { search?: ReactNode; filters?: ReactNode; activeFilters?: number; onClear?: () => void; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {search}
        {filters && (
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal /> Filters
              {activeFilters > 0 && <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">{activeFilters}</span>}
              <ChevronDown className={cn("transition-transform", open && "rotate-180")} />
            </Button>
          </CollapsibleTrigger>
        )}
        {children}
      </div>
      {filters && (
        <CollapsibleContent>
          <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 p-3">
            {filters}
            {onClear && activeFilters > 0 && (
              <Button variant="ghost" size="sm" onClick={onClear}>
                Clear filters
              </Button>
            )}
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  );
}

export function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel = "Delete", destructive = true, onConfirm }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; description: string; confirmLabel?: string; destructive?: boolean; onConfirm: () => void }) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction className={destructive ? buttonVariants({ variant: "destructive" }) : undefined} onClick={onConfirm}>
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function ProgressBar({ value, className, tone = "primary" }: { value: number; className?: string; tone?: "primary" | "success" | "warning" | "danger" }) {
  const fill = { primary: "bg-primary", success: "bg-success", warning: "bg-warning", danger: "bg-destructive" }[tone];
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("h-full rounded-full transition-all", fill)} style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }} />
    </div>
  );
}

/** "← Back to …" link at the top of a detail page. */
export function BackLink({ label, ...link }: { label: string } & LinkProps) {
  return (
    <Link {...link} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
      <ArrowLeft className="size-4" /> {label}
    </Link>
  );
}

/** Label / value row for profile and detail panels. */
export function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 text-sm">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="min-w-0 text-right font-medium text-foreground">{children}</span>
    </div>
  );
}
