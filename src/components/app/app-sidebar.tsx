import { Link, useRouterState } from "@tanstack/react-router";

import { Logo } from "@/components/app/logo";
import { navGroups } from "@/components/app/nav";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";

export function AppSidebar() {
  const { state, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b px-3">
        <Link to="/dashboard" aria-label="WORKFORCE AI home">
          <Logo compact={collapsed} />
        </Link>
      </SidebarHeader>
      <SidebarContent className="gap-0 py-1">
        {navGroups.map((group) => (
          <SidebarGroup key={group.label} className="py-1.5">
            <SidebarGroupLabel className="h-7 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                  return (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title} className="data-[active=true]:bg-primary/10 data-[active=true]:font-semibold data-[active=true]:text-primary">
                        <Link to={item.to} onClick={() => setOpenMobile(false)}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      {!collapsed && <SidebarFooter className="border-t p-3 text-xs text-muted-foreground">Prototype workspace · sample data · AI actions are simulated</SidebarFooter>}
    </Sidebar>
  );
}
