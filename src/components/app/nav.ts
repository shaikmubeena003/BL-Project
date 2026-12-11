import { BarChart3, Bot, Briefcase, FolderKanban, LayoutDashboard, LifeBuoy, ListChecks, Receipt, Settings, Users, Workflow } from "lucide-react";

export const navGroups = [
  {
    label: "Workspace",
    items: [
      { title: "Overview", to: "/dashboard", icon: LayoutDashboard },
      { title: "My Tasks", to: "/tasks", icon: ListChecks },
      { title: "Team", to: "/workforce", icon: Users },
      { title: "AI Assistants", to: "/ai-employees", icon: Bot },
    ],
  },
  {
    label: "Business",
    items: [
      { title: "Clients & Leads", to: "/clients", icon: Briefcase },
      { title: "Projects", to: "/projects", icon: FolderKanban },
      { title: "Workflow Automation", to: "/workflows", icon: Workflow },
    ],
  },
  {
    label: "Management",
    items: [
      { title: "Finance", to: "/finance", icon: Receipt },
      { title: "Support", to: "/support", icon: LifeBuoy },
      { title: "Reports", to: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Settings",
    items: [{ title: "Workspace Settings", to: "/settings", icon: Settings }],
  },
] as const;

export const navItems = navGroups.flatMap((group) => [...group.items]);
