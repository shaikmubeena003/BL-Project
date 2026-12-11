import { Link, Outlet, createFileRoute, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { AlarmClock, AlertTriangle, Bell, Bot, CalendarClock, CreditCard, Flag, Info, LifeBuoy, LogOut, ShieldCheck, UserCheck, type LucideIcon } from "lucide-react";

import { AppSidebar } from "@/components/app/app-sidebar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { NotificationKind } from "@/data/types";
import { cn } from "@/lib/utils";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { getSession, signOut } from "@/lib/demo-auth";
import { initials } from "@/lib/format";
import { WorkspaceProvider, useWorkspace } from "@/lib/workspace-store";

// The demo session lives in the browser, so this branch renders on the client only.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: () => {
    const session = getSession();
    if (!session) throw redirect({ to: "/login" });
    return { session };
  },
  component: AppLayout,
});

function AppLayout() {
  const { session } = Route.useRouteContext();
  return (
    <WorkspaceProvider userName={session.name}>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-surface">
          <AppSidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar />
            <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
              <Outlet />
            </main>
          </div>
        </div>
      </SidebarProvider>
    </WorkspaceProvider>
  );
}

function TopBar() {
  const { session } = Route.useRouteContext();
  const { settings } = useWorkspace();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate({ to: "/login", replace: true });
  };

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur">
      <SidebarTrigger />
      <span className="hidden text-sm text-muted-foreground sm:inline">{session.company}</span>
      <div className="ml-auto flex items-center gap-2">
        <span className="hidden rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground md:inline">Viewing as {settings.viewAs}</span>
        <NotificationsBell />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full p-1 pr-3 text-sm font-medium transition-colors hover:bg-accent" aria-label="Account menu">
              <span className="grid size-8 place-items-center rounded-full bg-navy text-xs font-semibold text-navy-foreground">{initials(session.name)}</span>
              <span className="hidden sm:inline">{session.name}</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>{session.name}</div>
              <div className="text-xs font-normal text-muted-foreground">{session.email}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={handleSignOut}>
              <LogOut /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

const notificationIcon: Record<NotificationKind, { icon: LucideIcon; className: string }> = {
  assigned: { icon: UserCheck, className: "bg-ai-soft text-ai" },
  deadline: { icon: CalendarClock, className: "bg-warning-soft text-warning" },
  overdue: { icon: AlarmClock, className: "bg-destructive-soft text-destructive" },
  approval: { icon: ShieldCheck, className: "bg-teal-soft text-teal" },
  "ai-failed": { icon: Bot, className: "bg-destructive-soft text-destructive" },
  milestone: { icon: Flag, className: "bg-warning-soft text-warning" },
  ticket: { icon: LifeBuoy, className: "bg-ai-soft text-ai" },
  payment: { icon: CreditCard, className: "bg-success-soft text-success" },
  info: { icon: Info, className: "bg-muted text-muted-foreground" },
};

function NotificationsBell() {
  const { notifications, markNotificationsRead } = useWorkspace();
  const router = useRouter();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${unread} unread`}>
          <Bell />
          {unread > 0 && <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-destructive text-[10px] font-semibold text-destructive-foreground">{unread > 9 ? "9+" : unread}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(22rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <div className="text-sm font-semibold">Notifications</div>
            <div className="text-xs text-muted-foreground">Simulated alerts from sample data</div>
          </div>
          {unread > 0 && (
            <Button variant="ghost" size="sm" onClick={markNotificationsRead}>
              Mark all read
            </Button>
          )}
        </div>
        {notifications.length === 0 ? (
          <p className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-muted-foreground">
            <AlertTriangle className="size-4" /> Nothing new right now.
          </p>
        ) : (
          <ul className="max-h-96 divide-y overflow-y-auto">
            {notifications.slice(0, 20).map((n) => {
              const meta = notificationIcon[n.kind];
              return (
                <li key={n.id}>
                  <button
                    type="button"
                    className={cn("flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-accent", !n.read && "bg-primary/5")}
                    onClick={() => {
                      if (n.to) router.history.push(n.to);
                    }}
                  >
                    <span className={cn("mt-0.5 grid size-8 shrink-0 place-items-center rounded-full", meta.className)}>
                      <meta.icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{n.title}</span>
                      <span className="block text-sm text-muted-foreground">{n.detail}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{n.time}</span>
                    </span>
                    {!n.read && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
