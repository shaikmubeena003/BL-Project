import type { ModuleKey, PermissionAction, RoleName, RolePermissions, WorkspaceSettings } from "./types";

export const roleNames: RoleName[] = ["Workspace Admin", "Manager", "Sales Employee", "Project Employee", "Finance Employee", "Support Employee"];
export const permissionActions: PermissionAction[] = ["view", "create", "edit", "approve", "delete"];
export const moduleLabels: Record<ModuleKey, string> = {
  tasks: "My Tasks",
  projects: "Projects",
  team: "Team",
  ai: "AI Assistants",
  clients: "Clients & Leads",
  workflows: "Workflow Automation",
  finance: "Finance",
  support: "Support",
  reports: "Reports",
  settings: "Workspace Settings",
};
export const moduleKeys = Object.keys(moduleLabels) as ModuleKey[];

const all: PermissionAction[] = ["view", "create", "edit", "approve", "delete"];
const work: PermissionAction[] = ["view", "create", "edit"];
const view: PermissionAction[] = ["view"];
const none: PermissionAction[] = [];

const row = (over: Partial<Record<ModuleKey, PermissionAction[]>>, fallback: PermissionAction[]) =>
  Object.fromEntries(moduleKeys.map((key) => [key, over[key] ?? fallback])) as Record<ModuleKey, PermissionAction[]>;

export const defaultRolePermissions: RolePermissions = {
  "Workspace Admin": row({}, all),
  Manager: row({ finance: view, settings: view }, all),
  "Sales Employee": row({ clients: work, tasks: work, projects: view, reports: view, team: view, ai: view }, none),
  "Project Employee": row({ tasks: work, projects: work, clients: view, team: view, ai: view, support: view }, none),
  "Finance Employee": row({ finance: all, clients: view, tasks: work, reports: view, team: view }, none),
  "Support Employee": row({ support: work, clients: view, tasks: work, team: view, ai: view }, none),
};

export const defaultSettings: WorkspaceSettings = {
  company: { name: "Lumina Digital Works", industry: "Software and digital agency", website: "www.luminadigital.example", email: "hello@luminadigital.example", address: "4th Floor, Cyber Heights, HITEC City, Hyderabad 500081", timezone: "Asia/Kolkata (UTC+5:30)", logo: null },
  departments: ["Sales", "Development", "Finance", "Operations", "Support", "Marketing", "Design"],
  rolePermissions: defaultRolePermissions,
  notifications: { taskAssigned: true, deadlines: true, aiExecution: true, approvals: true, supportTickets: true, payments: false },
  viewAs: "Workspace Admin",
};
