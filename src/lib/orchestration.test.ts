import { describe, expect, it } from "vitest";

import type { Task, Worker } from "@/data/types";
import { assignTask } from "./orchestration";

const worker = (over: Partial<Worker> & Pick<Worker, "id" | "kind">): Worker => ({
  name: over.id,
  role: "",
  department: "",
  skills: ["Invoicing"],
  permissions: [],
  status: "Active",
  load: 0,
  capacity: 10,
  detail: "",
  ...over,
});

const task = (over: Partial<Task> = {}): Task => ({
  id: "t",
  title: "",
  description: "",
  clientId: null,
  projectId: null,
  skill: "Invoicing",
  priority: "Medium",
  status: "To Do",
  startDate: "2026-12-10",
  dueDate: "2026-12-11",
  createdBy: "",
  history: [],
  assigneeId: null,
  automatable: true,
  sensitive: false,
  ...over,
});

describe("assignTask", () => {
  it("gives routine work to an AI employee over a human", () => {
    const result = assignTask(task(), [worker({ id: "h", kind: "human" }), worker({ id: "a", kind: "ai", load: 5 })]);
    expect(result.assignee?.id).toBe("a");
    expect(result.requiresApproval).toBe(false);
  });

  it("never gives work that needs a person to an AI employee", () => {
    const result = assignTask(task({ automatable: false }), [worker({ id: "h", kind: "human", load: 9 }), worker({ id: "a", kind: "ai" })]);
    expect(result.assignee?.id).toBe("h");
  });

  it("picks the worker with the lightest workload", () => {
    const result = assignTask(task({ automatable: false }), [
      worker({ id: "busy", kind: "human", load: 8 }),
      worker({ id: "free", kind: "human", load: 2 }),
    ]);
    expect(result.assignee?.id).toBe("free");
  });

  it("skips workers without the skill, the permission or spare capacity", () => {
    const result = assignTask(task({ permission: "send-invoice" }), [
      worker({ id: "no-skill", kind: "ai", skills: ["Content"], permissions: ["send-invoice"] }),
      worker({ id: "no-permission", kind: "ai" }),
      worker({ id: "full", kind: "ai", permissions: ["send-invoice"], load: 10 }),
      worker({ id: "paused", kind: "ai", permissions: ["send-invoice"], status: "Paused" }),
    ]);
    expect(result.assignee).toBeNull();
  });

  it("holds sensitive work for manager approval when an AI employee takes it", () => {
    const viaAi = assignTask(task({ sensitive: true }), [worker({ id: "a", kind: "ai" })]);
    expect(viaAi.requiresApproval).toBe(true);
    const viaHuman = assignTask(task({ sensitive: true }), [worker({ id: "h", kind: "human" })]);
    expect(viaHuman.requiresApproval).toBe(false);
  });
});
