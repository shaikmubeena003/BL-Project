import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";

import { clients as seedClients } from "@/data/clients";
import { invoices as seedInvoices, payments as seedPayments } from "@/data/finance";
import { activities as seedActivities, approvals as seedApprovals, auditLog as seedAudit, invitations as seedInvitations, notifications as seedNotifications } from "@/data/operations";
import { projects as seedProjects } from "@/data/projects";
import { defaultSettings } from "@/data/settings";
import { maintenance as seedMaintenance, tickets as seedTickets } from "@/data/support";
import { tasks as seedTasks } from "@/data/tasks";
import { SAMPLE_TODAY } from "@/data/today";
import type { Activity, AppNotification, Approval, AuditEntry, Client, Execution, Invitation, Invoice, MaintenanceItem, ModuleKey, Payment, PermissionAction, Project, Task, Ticket, Worker, Workflow, WorkspaceSettings } from "@/data/types";
import { executions as seedExecutions, workflows as seedWorkflows } from "@/data/workflows";
import { simulatedAgentActions, workers as seedWorkers } from "@/data/workforce";
import { assignTask, type Assignment } from "@/lib/orchestration";

// In-memory workspace state for the prototype. Screens read and change data only through
// this store, so a backend can replace the seed data and actions without touching screens.
// Module-specific actions (payments, lead conversion, workflow runs …) live in
// src/lib/actions/* and are built from the generic add / update / remove / log / notify here.

export type Collections = {
  workers: Worker[];
  tasks: Task[];
  projects: Project[];
  clients: Client[];
  invoices: Invoice[];
  payments: Payment[];
  tickets: Ticket[];
  maintenance: MaintenanceItem[];
  workflows: Workflow[];
  executions: Execution[];
  approvals: Approval[];
  activities: Activity[];
  notifications: AppNotification[];
  invitations: Invitation[];
  audit: AuditEntry[];
};
type Key = keyof Collections;
type Row<K extends Key> = Collections[K][number];
type State = Collections & { settings: WorkspaceSettings };

export type TaskInput = Pick<Task, "title" | "description" | "clientId" | "projectId" | "skill" | "priority" | "startDate" | "dueDate" | "assigneeId" | "sensitive"> & Partial<Pick<Task, "status" | "permission">>;
export type AssignResult = { ok: true; assignee: Worker; requiresApproval: boolean } | { ok: false; reason: string };

export type WorkspaceStore = State & {
  /** Name of the signed-in person, used as the author of changes. */
  userName: string;
  /** Whether the role chosen in Settings ("view as") may do this. Demo behaviour, not real security. */
  can: (module: ModuleKey, action: PermissionAction) => boolean;
  newId: (prefix: string) => string;
  add: <K extends Key>(key: K, record: Row<K>) => void;
  update: <K extends Key>(key: K, id: string, patch: Partial<Row<K>>) => void;
  remove: <K extends Key>(key: K, id: string) => void;
  updateSettings: (patch: Partial<WorkspaceSettings>) => void;
  /** Adds to the activity feed (and the audit history when a person did it). Actor defaults to the signed-in person. */
  log: (entry: Omit<Activity, "id" | "time" | "actorName" | "actorKind"> & Partial<Pick<Activity, "actorName" | "actorKind">>) => Activity;
  notify: (entry: Omit<AppNotification, "id" | "time" | "read">) => void;
  markNotificationsRead: () => void;

  createTask: (input: TaskInput) => Task;
  /** Edits a task, keeping history, workload and notifications in step. Use assignTaskTo to change the assignee. */
  updateTask: (id: string, patch: Partial<Omit<Task, "id" | "history" | "assigneeId">>) => void;
  deleteTask: (id: string) => void;
  /** Assigns (or unassigns with null). Sensitive work given to an AI assistant waits for approval. */
  assignTaskTo: (taskId: string, workerId: string | null) => AssignResult;
  /** Simulated recommendation from the orchestration rule. */
  recommendFor: (task: Pick<Task, "skill" | "automatable" | "sensitive" | "permission">) => Assignment;
  autoAssign: (taskId: string) => Assignment | null;
  resolveApproval: (approvalId: string, approved: boolean) => void;
  simulateAgentAction: () => Activity | null;
};

const WorkspaceContext = createContext<WorkspaceStore | null>(null);

const seed = (): State => ({
  workers: seedWorkers,
  tasks: seedTasks,
  projects: seedProjects,
  clients: seedClients,
  invoices: seedInvoices,
  payments: seedPayments,
  tickets: seedTickets,
  maintenance: seedMaintenance,
  workflows: seedWorkflows,
  executions: seedExecutions,
  approvals: seedApprovals,
  activities: seedActivities,
  notifications: seedNotifications,
  invitations: seedInvitations,
  audit: seedAudit,
  settings: defaultSettings,
});

const countsTowardLoad = (task: Task) => task.assigneeId !== null && task.status !== "Completed";

/** Moves one unit of workload between workers when a task's assignee or open/closed state changes. */
function shiftLoad(workers: Worker[], before: Task | null, after: Task | null): Worker[] {
  const from = before && countsTowardLoad(before) ? before.assigneeId : null;
  const to = after && countsTowardLoad(after) ? after.assigneeId : null;
  if (from === to) return workers;
  return workers.map((w) => (w.id === from ? { ...w, load: Math.max(w.load - 1, 0) } : w.id === to ? { ...w, load: w.load + 1 } : w));
}

export function WorkspaceProvider({ children, userName = "You" }: { children: ReactNode; userName?: string }) {
  const [state, setState] = useState(seed);
  const ref = useRef(state);
  const counter = useRef(0);

  const store = useMemo(() => {
    // Every action reads the latest state from the ref, so several calls in one click build on each other.
    const commit = (fn: (s: State) => State) => {
      ref.current = fn(ref.current);
      setState(ref.current);
    };
    const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${++counter.current}`;

    const add: WorkspaceStore["add"] = (key, record) => commit((s) => ({ ...s, [key]: [record, ...s[key]] }));
    const update: WorkspaceStore["update"] = (key, id, patch) =>
      commit((s) => ({ ...s, [key]: (s[key] as { id: string }[]).map((row) => (row.id === id ? { ...row, ...patch } : row)) }));
    const remove: WorkspaceStore["remove"] = (key, id) => commit((s) => ({ ...s, [key]: (s[key] as { id: string }[]).filter((row) => row.id !== id) }));
    const updateSettings: WorkspaceStore["updateSettings"] = (patch) => commit((s) => ({ ...s, settings: { ...s.settings, ...patch } }));

    const log: WorkspaceStore["log"] = (entry) => {
      const activity: Activity = { actorName: userName, actorKind: "human", ...entry, id: newId("log"), time: "Just now", date: SAMPLE_TODAY };
      commit((s) => ({
        ...s,
        activities: [activity, ...s.activities],
        audit: activity.actorKind === "human" ? [{ id: newId("au"), actor: activity.actorName, action: activity.text, at: `${SAMPLE_TODAY} · just now` }, ...s.audit] : s.audit,
      }));
      return activity;
    };
    const notify: WorkspaceStore["notify"] = (entry) =>
      commit((s) => ({ ...s, notifications: [{ ...entry, id: newId("n"), time: "Just now", read: false }, ...s.notifications] }));
    const markNotificationsRead = () => commit((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) }));

    const event = (text: string) => ({ id: newId("e"), text, by: userName, at: SAMPLE_TODAY });
    const workerName = (id: string | null) => ref.current.workers.find((w) => w.id === id)?.name ?? "nobody";
    const replaceTask = (before: Task | null, after: Task | null) =>
      commit((s) => ({
        ...s,
        tasks: after === null ? s.tasks.filter((t) => t.id !== before?.id) : before === null ? [after, ...s.tasks] : s.tasks.map((t) => (t.id === after.id ? after : t)),
        workers: shiftLoad(s.workers, before, after),
      }));

    const assignTaskTo: WorkspaceStore["assignTaskTo"] = (taskId, workerId) => {
      const task = ref.current.tasks.find((t) => t.id === taskId);
      if (!task) return { ok: false, reason: "That task no longer exists." };
      // A waiting approval for the previous assignee no longer applies.
      commit((s) => ({ ...s, approvals: s.approvals.map((a) => (a.taskId === taskId && a.status === "Pending" ? { ...a, status: "Rejected" } : a)) }));
      if (workerId === null) {
        replaceTask(task, { ...task, assigneeId: null, awaitingApproval: false, history: [...task.history, event("Unassigned")] });
        return { ok: false, reason: "Task is now unassigned." };
      }
      const worker = ref.current.workers.find((w) => w.id === workerId);
      if (!worker) return { ok: false, reason: "That person is no longer in the workspace." };
      if (worker.status === "Deactivated" || worker.status === "Paused") return { ok: false, reason: `${worker.name} is ${worker.status.toLowerCase()} and cannot take work.` };
      const requiresApproval = worker.kind === "ai" && task.sensitive;
      replaceTask(task, {
        ...task,
        assigneeId: worker.id,
        awaitingApproval: requiresApproval,
        history: [...task.history, event(`Assigned to ${worker.name}${requiresApproval ? " — waiting for manager approval" : ""}`)],
      });
      if (requiresApproval) {
        const client = ref.current.clients.find((c) => c.id === task.clientId);
        add("approvals", {
          id: newId("ap"),
          title: task.title,
          detail: `${worker.name} is ready to start this task. It is marked sensitive, so a person must approve first.`,
          requestedBy: worker.name,
          requestedById: worker.id,
          risk: task.priority === "Critical" || task.priority === "High" ? "High" : "Medium",
          related: client?.company ?? "Internal",
          requestedAt: SAMPLE_TODAY,
          status: "Pending",
          taskId,
          ...(task.clientId ? { clientId: task.clientId } : {}),
        });
        notify({ kind: "approval", title: "Approval requested", detail: `${worker.name} needs approval to start “${task.title}”.`, to: "/ai-employees" });
      }
      notify({ kind: "assigned", title: "Task assigned", detail: `“${task.title}” went to ${worker.name}.`, to: "/tasks" });
      log({
        text: `assigned “${task.title}” to ${worker.name}${requiresApproval ? " — waiting for approval" : ""}`,
        taskId,
        workerId: worker.id,
        ...(task.projectId ? { projectId: task.projectId } : {}),
        ...(task.clientId ? { clientId: task.clientId } : {}),
      });
      return { ok: true, assignee: worker, requiresApproval };
    };

    const createTask: WorkspaceStore["createTask"] = (input) => {
      const automatable = ref.current.workers.some((w) => w.kind === "ai" && w.skills.includes(input.skill));
      const { assigneeId, ...rest } = input;
      const task: Task = { status: "To Do", ...rest, id: newId("t"), assigneeId: null, createdBy: userName, automatable, history: [event("Task created")] };
      replaceTask(null, task);
      log({ text: `created the task “${task.title}”`, taskId: task.id, ...(task.projectId ? { projectId: task.projectId } : {}), ...(task.clientId ? { clientId: task.clientId } : {}) });
      if (assigneeId) assignTaskTo(task.id, assigneeId);
      return ref.current.tasks.find((t) => t.id === task.id) ?? task;
    };

    const updateTask: WorkspaceStore["updateTask"] = (id, patch) => {
      const before = ref.current.tasks.find((t) => t.id === id);
      if (!before) return;
      const changes: string[] = [];
      if (patch.status && patch.status !== before.status) changes.push(`Status changed from ${before.status} to ${patch.status}`);
      if (patch.priority && patch.priority !== before.priority) changes.push(`Priority changed from ${before.priority} to ${patch.priority}`);
      if (patch.dueDate && patch.dueDate !== before.dueDate) changes.push(`Due date moved to ${patch.dueDate}`);
      if (changes.length === 0) changes.push("Details edited");
      const after: Task = { ...before, ...patch, history: [...before.history, ...changes.map(event)] };
      replaceTask(before, after);
      const refs = { taskId: id, ...(after.projectId ? { projectId: after.projectId } : {}), ...(after.clientId ? { clientId: after.clientId } : {}), ...(after.assigneeId ? { workerId: after.assigneeId } : {}) };
      if (patch.status && patch.status !== before.status) log({ text: `moved “${after.title}” to ${patch.status}`, ...refs });
      else log({ text: `updated “${after.title}”`, ...refs });
      if (patch.status === "Blocked" && before.status !== "Blocked") notify({ kind: "overdue", title: "Task blocked", detail: `“${after.title}” is blocked and needs attention.`, to: "/tasks" });
    };

    const deleteTask: WorkspaceStore["deleteTask"] = (id) => {
      const before = ref.current.tasks.find((t) => t.id === id);
      if (!before) return;
      replaceTask(before, null);
      commit((s) => ({ ...s, approvals: s.approvals.filter((a) => a.taskId !== id || a.status !== "Pending") }));
      log({ text: `deleted the task “${before.title}”`, ...(before.projectId ? { projectId: before.projectId } : {}) });
    };

    const recommendFor: WorkspaceStore["recommendFor"] = (task) =>
      assignTask({ ...task, automatable: task.automatable || ref.current.workers.some((w) => w.kind === "ai" && w.skills.includes(task.skill)) }, ref.current.workers);

    const autoAssign: WorkspaceStore["autoAssign"] = (taskId) => {
      const task = ref.current.tasks.find((t) => t.id === taskId);
      if (!task) return null;
      const result = assignTask(task, ref.current.workers);
      if (result.assignee) assignTaskTo(taskId, result.assignee.id);
      return result;
    };

    const resolveApproval: WorkspaceStore["resolveApproval"] = (approvalId, approved) => {
      const approval = ref.current.approvals.find((a) => a.id === approvalId);
      if (!approval || approval.status !== "Pending") return;
      update("approvals", approvalId, { status: approved ? "Approved" : "Rejected" });
      const task = ref.current.tasks.find((t) => t.id === approval.taskId);
      if (task) {
        replaceTask(
          task,
          approved
            ? { ...task, awaitingApproval: false, status: "In Progress", history: [...task.history, event(`Approved — ${approval.requestedBy} can start`)] }
            : { ...task, awaitingApproval: false, assigneeId: null, history: [...task.history, event(`Rejected for ${approval.requestedBy} — task is unassigned again`)] },
        );
      }
      log({
        text: `${approved ? "approved" : "rejected"} “${approval.title}” requested by ${approval.requestedBy}`,
        ...(approval.taskId ? { taskId: approval.taskId } : {}),
        ...(approval.clientId ? { clientId: approval.clientId } : {}),
        ...(approval.requestedById ? { workerId: approval.requestedById } : {}),
      });
    };

    const simulateAgentAction: WorkspaceStore["simulateAgentAction"] = () => {
      const active = simulatedAgentActions.filter((a) => ref.current.workers.some((w) => w.id === a.agentId && w.status === "Active"));
      const action = active[counter.current++ % Math.max(active.length, 1)];
      const agent = ref.current.workers.find((w) => w.id === action?.agentId);
      if (!action || !agent) return null;
      if (action.failed) notify({ kind: "ai-failed", title: "AI assistant could not finish", detail: `${agent.name} ${action.text}.`, to: "/ai-employees" });
      else update("workers", agent.id, { tasksCompleted: (agent.tasksCompleted ?? 0) + 1 });
      return log({ actorName: agent.name, actorKind: "ai", text: action.text, simulated: true, outcome: action.failed ? "failed" : "success", workerId: agent.id });
    };

    const can: WorkspaceStore["can"] = (module, action) => ref.current.settings.rolePermissions[ref.current.settings.viewAs][module].includes(action);

    return { userName, can, newId, add, update, remove, updateSettings, log, notify, markNotificationsRead, createTask, updateTask, deleteTask, assignTaskTo, recommendFor, autoAssign, resolveApproval, simulateAgentAction };
  }, [userName]);

  const value = useMemo(() => ({ ...state, ...store }), [state, store]);
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const store = useContext(WorkspaceContext);
  if (!store) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return store;
}
