import type { Execution, Workflow, WorkflowStep, WorkflowStepType } from "./types";

export const stepTypes: { type: WorkflowStepType; question: string }[] = [
  { type: "Trigger", question: "What starts the workflow?" },
  { type: "Condition", question: "What should the system check?" },
  { type: "Action", question: "What should happen?" },
  { type: "Assignment", question: "Who or which AI assistant should do it?" },
  { type: "Approval", question: "Is human approval required?" },
  { type: "Notification", question: "Who should be notified?" },
];

const steps = (id: string, list: [WorkflowStepType, string, string?][]): WorkflowStep[] =>
  list.map(([type, title, assigneeId], i) => ({ id: `${id}-s${i + 1}`, type, title, ...(assigneeId ? { assigneeId } : {}) }));

export const workflows: Workflow[] = [
  { id: "w1", name: "New lead to follow-up", description: "Takes a new enquiry from first contact to an approved follow-up message.", trigger: "A new lead is created", status: "Active", createdBy: "Leila Haddad", lastRun: "2026-12-10",
    steps: steps("w1", [
      ["Trigger", "A new lead is created"],
      ["Condition", "Validate required information"],
      ["Condition", "Check for duplicate records"],
      ["Action", "AI Lead Assistant categorises the lead", "a1"],
      ["Action", "Recommend a suitable salesperson", "a1"],
      ["Assignment", "Assign the lead after confirmation", "h5"],
      ["Action", "AI Follow-up Assistant prepares a message", "a2"],
      ["Approval", "Salesperson reviews and approves the message", "h6"],
      ["Action", "Record the communication"],
      ["Notification", "Send a reminder if follow-up is delayed", "a2"],
      ["Notification", "Escalate overdue tasks to the manager", "h5"],
    ]) },
  { id: "w2", name: "Overdue invoice reminder", description: "Prepares a polite reminder when an invoice passes its due date.", trigger: "An invoice becomes overdue", status: "Active", createdBy: "Dev Kapoor", lastRun: "2026-12-09",
    steps: steps("w2", [["Trigger", "An invoice becomes overdue"], ["Action", "AI Follow-up Assistant drafts a reminder", "a2"], ["Approval", "Finance approves the reminder", "h8"], ["Notification", "Tell the account owner"]]) },
  { id: "w3", name: "Support ticket triage", description: "Sorts each new ticket and suggests who should handle it.", trigger: "A new support ticket arrives", status: "Active", createdBy: "Hannah Brooks", lastRun: "2026-12-10",
    steps: steps("w3", [["Trigger", "A new support ticket arrives"], ["Action", "AI Support Assistant categorises the ticket", "a3"], ["Condition", "Is it critical?"], ["Assignment", "Recommend a support employee", "a3"], ["Notification", "Notify the support lead", "h9"]]) },
  { id: "w4", name: "Client onboarding", description: "Books the welcome call and tracks the onboarding checklist.", trigger: "A lead is converted to a client", status: "Active", createdBy: "Kenji Arai", lastRun: "2026-12-03",
    steps: steps("w4", [["Trigger", "A lead is converted to a client"], ["Action", "AI Scheduling Assistant proposes a welcome call", "a4"], ["Assignment", "Assign an account owner", "h10"], ["Action", "Create the onboarding checklist"], ["Notification", "Introduce the team to the client"]]) },
  { id: "w5", name: "Weekly status reports", description: "Builds a weekly progress summary for each active project.", trigger: "Every Friday at 4 pm", status: "Paused", createdBy: "Kenji Arai", lastRun: "2026-11-27",
    steps: steps("w5", [["Trigger", "Every Friday at 4 pm"], ["Action", "AI Reporting Assistant compiles the report", "a5"], ["Approval", "Project manager reviews the report", "h10"]]) },
  { id: "w6", name: "Release sign-off", description: "Collects QA and manager approval before a release.", trigger: "A build is marked ready", status: "Draft", createdBy: "Tomás Herrera", lastRun: null,
    steps: steps("w6", [["Trigger", "A build is marked ready"], ["Condition", "All tests passed?"], ["Approval", "QA lead signs off", "h4"], ["Notification", "Tell the project team"]]) },
];

export const executions: Execution[] = [
  { id: "ex-1", workflowId: "w1", startedAt: "2026-12-10", currentStep: 8, status: "Waiting for approval", actorId: "h6", note: "Follow-up message for Greyfield Architects is waiting for review" },
  { id: "ex-2", workflowId: "w3", startedAt: "2026-12-10", currentStep: 5, status: "Completed", actorId: "a3" },
  { id: "ex-3", workflowId: "w1", startedAt: "2026-12-09", currentStep: 11, status: "Completed", actorId: "a2" },
  { id: "ex-4", workflowId: "w2", startedAt: "2026-12-09", currentStep: 3, status: "Waiting for approval", actorId: "h8", note: "Reminder for INV-2035 needs finance approval" },
  { id: "ex-5", workflowId: "w3", startedAt: "2026-12-08", currentStep: 2, status: "Failed", actorId: "a3", note: "Could not categorise SUP-316 — description unclear" },
  { id: "ex-6", workflowId: "w1", startedAt: "2026-12-08", currentStep: 3, status: "Failed", actorId: "a1", note: "Duplicate found: Kestrel Outdoor already exists" },
  { id: "ex-7", workflowId: "w4", startedAt: "2026-12-03", currentStep: 5, status: "Completed", actorId: "a4" },
  { id: "ex-8", workflowId: "w5", startedAt: "2026-11-27", currentStep: 3, status: "Completed", actorId: "a5" },
];
