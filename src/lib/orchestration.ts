import type { Task, Worker } from "@/data/types";

export type Assignment =
  | { assignee: Worker; requiresApproval: boolean; reason: string }
  | { assignee: null; requiresApproval: false; reason: string };

const isAvailable = (w: Worker) =>
  (w.status === "Active" || w.status === "Busy") && w.load < w.capacity;

const utilisation = (w: Worker) => w.load / w.capacity;

/**
 * Human–AI orchestration rule.
 * 1. Only workers with the skill, the required permission and spare capacity are eligible.
 * 2. Work an AI assistant can do goes to an AI assistant first; everything else goes to a human.
 * 3. Within that group the least-loaded worker wins.
 * 4. Sensitive work given to an AI assistant waits for manager approval.
 */
export function assignTask(task: Pick<Task, "skill" | "automatable" | "sensitive" | "permission">, workers: Worker[]): Assignment {
  const eligible = workers.filter(
    (w) =>
      isAvailable(w) &&
      w.skills.includes(task.skill) &&
      (task.permission === undefined || w.permissions.includes(task.permission)) &&
      (w.kind === "human" || task.automatable),
  );

  const ai = eligible.filter((w) => w.kind === "ai");
  const pool = ai.length > 0 ? ai : eligible;
  const assignee = [...pool].sort((a, b) => utilisation(a) - utilisation(b))[0];

  if (!assignee) {
    return {
      assignee: null,
      requiresApproval: false,
      reason: `No available worker has the “${task.skill}” skill and permission.`,
    };
  }

  const requiresApproval = assignee.kind === "ai" && task.sensitive;
  const free = assignee.capacity - assignee.load;
  const reason =
    assignee.kind === "ai"
      ? `Routine ${task.skill.toLowerCase()} work — ${assignee.name} has room for ${free} more tasks${requiresApproval ? "; sensitive, so a manager must approve" : ""}.`
      : `Needs a person — ${assignee.name} has the skill and the lightest workload.`;

  return { assignee, requiresApproval, reason };
}
