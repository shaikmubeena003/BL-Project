// Shared domain types. Sample data in src/data mirrors the shape a backend would return.
// Records point at each other by id (clientId, projectId, assigneeId …) so every module
// shows the same client, employee and project instead of its own copy.

export type WorkerKind = "human" | "ai";
export type WorkerStatus = "Active" | "Busy" | "On leave" | "Paused" | "Deactivated";

export type RoleName = "Workspace Admin" | "Manager" | "Sales Employee" | "Project Employee" | "Finance Employee" | "Support Employee";
export type ModuleKey = "tasks" | "projects" | "team" | "ai" | "clients" | "workflows" | "finance" | "support" | "reports" | "settings";
export type PermissionAction = "view" | "create" | "edit" | "approve" | "delete";

/** One thing an AI assistant may do. `key` doubles as the routing permission it grants. */
export type AiAction = { key: string; label: string; enabled: boolean; needsApproval: boolean };

export type Worker = {
  id: string;
  kind: WorkerKind;
  name: string;
  /** Humans: job title. AI assistants: short purpose line. */
  role: string;
  department: string;
  skills: string[];
  /** Routing permissions (e.g. "send-invoice"). For AI assistants keep in sync with enabled allowedActions keys. */
  permissions: string[];
  status: WorkerStatus;
  /** Open tasks currently assigned. The store keeps this in step with task changes. */
  load: number;
  /** Maximum open tasks this worker can hold. */
  capacity: number;
  /** Humans: work location. AI assistants: what the assistant is set up to do. */
  detail: string;
  /** Humans only. */
  email?: string;
  accessRole?: RoleName;
  joined?: string;
  /** AI assistants only. */
  successRate?: number;
  responsibilities?: string[];
  allowedActions?: AiAction[];
  modules?: ModuleKey[];
  workflowIds?: string[];
  tasksCompleted?: number;
};

export type Priority = "Low" | "Medium" | "High" | "Critical";
export type TaskStatus = "To Do" | "In Progress" | "In Review" | "Completed" | "Blocked";

export type TaskEvent = { id: string; text: string; by: string; at: string };

export type Task = {
  id: string;
  title: string;
  description: string;
  clientId: string | null;
  projectId: string | null;
  /** Type of work, matched against worker skills when recommending an assignee. */
  skill: string;
  priority: Priority;
  status: TaskStatus;
  startDate: string;
  dueDate: string;
  assigneeId: string | null;
  createdBy: string;
  /** True when an AI assistant is able to do this kind of work. */
  automatable: boolean;
  /** Sensitive work needs manager approval before an AI assistant acts. */
  sensitive: boolean;
  /** Permission the assignee must hold, if any. */
  permission?: string;
  /** Set while an AI assistant waits for a manager to approve this sensitive task. */
  awaitingApproval?: boolean;
  history: TaskEvent[];
};

export type LeadStage = "New Lead" | "Qualified" | "Contacted" | "Meeting Scheduled" | "Proposal Sent" | "Negotiation" | "Won" | "Lost";
/** Kept as an alias so older imports keep working. */
export type ClientStage = LeadStage;

export type TimelineKind = "call" | "email" | "meeting" | "note" | "follow-up" | "ai-draft" | "stage" | "system";
export type TimelineEntry = { id: string; kind: TimelineKind; text: string; by: string; byKind: WorkerKind; date: string; simulated?: boolean };

export type ChecklistItem = { id: string; label: string; done: boolean };

export type ClientAccount = {
  since: string;
  contractStart: string;
  renewalDate: string;
  contractTerm: string;
  onboardingStatus: "Not started" | "In progress" | "Complete";
  checklist: ChecklistItem[];
  /** Required documents; `done` means received. */
  documents: ChecklistItem[];
  teamIds: string[];
  /** Customer satisfaction, 0–100. */
  satisfaction: number;
};

/** A lead and the client it becomes are the same record: `kind` flips to "client" on conversion. */
export type Client = {
  id: string;
  kind: "lead" | "client";
  company: string;
  contact: string;
  email: string;
  phone: string;
  industry: string;
  source: string;
  requirement: string;
  /** Leads: budget. Clients: monthly contract value. */
  value: number;
  priority: Priority;
  /** Assigned salesperson / account owner (a worker id). */
  ownerId: string;
  stage: LeadStage;
  createdAt: string;
  lastTouch: string;
  timeline: TimelineEntry[];
  deal?: { proposal: string; quoteValue: number; notes: string; expectedClose: string };
  account?: ClientAccount;
};

export type ProjectStatus = "Planning" | "On Track" | "At Risk" | "On Hold" | "Completed";
export type Milestone = { id: string; title: string; dueDate: string; status: "Upcoming" | "Done" | "Delayed" };
export type ProjectFile = { id: string; name: string; size: string; addedBy: string; addedAt: string };

export type Project = {
  id: string;
  name: string;
  clientId: string | null;
  managerId: string;
  teamIds: string[];
  startDate: string;
  deadline: string;
  budget: number;
  /** 0–100. */
  progress: number;
  status: ProjectStatus;
  description: string;
  milestones: Milestone[];
  files: ProjectFile[];
};

/** Optional links let a module show only the activity that concerns one record. */
export type ActivityRefs = { taskId?: string; projectId?: string; clientId?: string; ticketId?: string; workerId?: string; workflowId?: string; invoiceId?: string };

export type Activity = ActivityRefs & {
  id: string;
  actorName: string;
  actorKind: WorkerKind;
  text: string;
  /** Friendly label such as "8 min ago". */
  time: string;
  /** ISO date of the event. */
  date?: string;
  /** True for anything an AI assistant "did" — all AI actions in the prototype are simulated. */
  simulated?: boolean;
  /** Outcome of a simulated AI action. */
  outcome?: "success" | "failed";
};

export type Approval = {
  id: string;
  title: string;
  detail: string;
  requestedBy: string;
  requestedById?: string;
  risk: "Low" | "Medium" | "High";
  /** Client, task or record this is about, as display text. */
  related?: string;
  requestedAt: string;
  status: "Pending" | "Approved" | "Rejected";
  taskId?: string;
  ticketId?: string;
  clientId?: string;
  executionId?: string;
};

export type NotificationKind = "assigned" | "deadline" | "overdue" | "approval" | "ai-failed" | "milestone" | "ticket" | "payment" | "info";
export type AppNotification = { id: string; kind: NotificationKind; title: string; detail: string; time: string; read: boolean; to?: string };

export type InvoiceStatus = "Draft" | "Sent" | "Partially Paid" | "Paid" | "Overdue" | "Cancelled";
export type InvoiceItem = { id: string; description: string; quantity: number; unitPrice: number };
export type Invoice = {
  /** Invoice number, e.g. "INV-2041". */
  id: string;
  clientId: string;
  issued: string;
  due: string;
  description: string;
  items: InvoiceItem[];
  /** Percent, e.g. 18. */
  taxRate: number;
  status: InvoiceStatus;
};
export type Payment = { id: string; invoiceId: string; clientId: string; amount: number; date: string; method: string; note?: string };

export type TicketStatus = "Open" | "In Progress" | "Waiting for Customer" | "Resolved" | "Closed";
export type TicketMessage = {
  id: string;
  kind: "customer" | "reply" | "internal" | "ai-draft";
  author: string;
  authorKind: WorkerKind | "customer";
  text: string;
  at: string;
};
export type TicketSuggestion = { category: string; priority: Priority; draft: string; recommendedAssigneeId: string; reason: string };
export type Ticket = {
  /** Ticket number, e.g. "SUP-318". */
  id: string;
  subject: string;
  clientId: string;
  description: string;
  category: string;
  priority: Priority;
  assigneeId: string | null;
  created: string;
  /** SLA: first response deadline and resolution deadline (ISO dates). */
  responseDue: string;
  due: string;
  firstResponseAt?: string;
  status: TicketStatus;
  messages: TicketMessage[];
  /** Simulated AI Support Assistant suggestion, shown until applied or dismissed. */
  aiSuggestion?: TicketSuggestion;
};
export type MaintenanceItem = {
  id: string;
  title: string;
  clientId: string;
  assigneeId: string;
  date: string;
  frequency: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Overdue";
};

export type WorkflowStepType = "Trigger" | "Condition" | "Action" | "Assignment" | "Approval" | "Notification";
export type WorkflowStep = { id: string; type: WorkflowStepType; title: string; detail?: string; assigneeId?: string };
export type Workflow = {
  id: string;
  name: string;
  description: string;
  trigger: string;
  steps: WorkflowStep[];
  status: "Active" | "Paused" | "Draft";
  createdBy: string;
  lastRun: string | null;
};
export type Execution = {
  id: string;
  workflowId: string;
  startedAt: string;
  /** 1-based index of the step the run reached. */
  currentStep: number;
  status: "Running" | "Completed" | "Failed" | "Waiting for approval";
  actorId: string | null;
  note?: string;
};

export type Invitation = { id: string; name: string; email: string; department: string; role: string; accessRole: RoleName; sentAt: string; status: "Pending" | "Accepted" | "Expired" };
export type AuditEntry = { id: string; actor: string; action: string; at: string };

export type NotificationPref = "taskAssigned" | "deadlines" | "aiExecution" | "approvals" | "supportTickets" | "payments";
export type RolePermissions = Record<RoleName, Record<ModuleKey, PermissionAction[]>>;
export type WorkspaceSettings = {
  company: { name: string; industry: string; website: string; email: string; address: string; timezone: string; logo: string | null };
  departments: string[];
  rolePermissions: RolePermissions;
  notifications: Record<NotificationPref, boolean>;
  /** Demo only: which role the signed-in person is treated as. */
  viewAs: RoleName;
};
