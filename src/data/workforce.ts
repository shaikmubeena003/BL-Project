import type { AiAction, Worker } from "./types";

export const departments = ["Sales", "Development", "Finance", "Operations", "Support", "Marketing", "Design"];

export const humans: Worker[] = [
  { id: "h1", kind: "human", name: "Ananya Rao", email: "ananya.rao@luminadigital.example", role: "Engineering Manager", accessRole: "Manager", department: "Development", skills: ["Code review", "Architecture", "Client calls"], permissions: ["approve-release", "client-contact"], status: "Active", load: 5, capacity: 8, detail: "Hyderabad", joined: "2021-03-15" },
  { id: "h2", kind: "human", name: "Marcus Feld", email: "marcus.feld@luminadigital.example", role: "Senior Backend Developer", accessRole: "Project Employee", department: "Development", skills: ["Backend", "Code review", "Bug fixing"], permissions: ["deploy"], status: "Busy", load: 7, capacity: 8, detail: "Berlin", joined: "2021-09-01" },
  { id: "h3", kind: "human", name: "Priya Nair", email: "priya.nair@luminadigital.example", role: "Frontend Developer", accessRole: "Project Employee", department: "Development", skills: ["Frontend", "Bug fixing"], permissions: [], status: "Active", load: 4, capacity: 8, detail: "Bengaluru", joined: "2023-02-20" },
  { id: "h4", kind: "human", name: "Tomás Herrera", email: "tomas.herrera@luminadigital.example", role: "QA Lead", accessRole: "Project Employee", department: "Development", skills: ["Testing", "Bug fixing"], permissions: ["approve-release"], status: "Active", load: 4, capacity: 7, detail: "Madrid", joined: "2022-06-13" },
  { id: "h5", kind: "human", name: "Leila Haddad", email: "leila.haddad@luminadigital.example", role: "Account Director", accessRole: "Manager", department: "Sales", skills: ["Client calls", "Proposals", "Renewals", "Client follow-up"], permissions: ["client-contact", "send-proposal"], status: "Active", load: 6, capacity: 9, detail: "Dubai", joined: "2020-11-02" },
  { id: "h6", kind: "human", name: "Jonas Whitlock", email: "jonas.whitlock@luminadigital.example", role: "Sales Executive", accessRole: "Sales Employee", department: "Sales", skills: ["Lead follow-up", "Proposals", "Client follow-up"], permissions: ["client-contact", "send-proposal"], status: "Active", load: 5, capacity: 10, detail: "London", joined: "2022-01-10" },
  { id: "h7", kind: "human", name: "Sofia Lindqvist", email: "sofia.lindqvist@luminadigital.example", role: "Marketing Strategist", accessRole: "Project Employee", department: "Marketing", skills: ["Content", "Campaigns", "Reporting"], permissions: ["client-contact"], status: "On leave", load: 0, capacity: 8, detail: "Stockholm", joined: "2022-08-22" },
  { id: "h8", kind: "human", name: "Dev Kapoor", email: "dev.kapoor@luminadigital.example", role: "Finance Controller", accessRole: "Finance Employee", department: "Finance", skills: ["Invoicing", "Reporting"], permissions: ["send-invoice", "approve-refund"], status: "Active", load: 4, capacity: 6, detail: "Mumbai", joined: "2021-05-17" },
  { id: "h9", kind: "human", name: "Hannah Brooks", email: "hannah.brooks@luminadigital.example", role: "Support Engineer", accessRole: "Support Employee", department: "Support", skills: ["Support triage", "Bug fixing"], permissions: ["client-contact"], status: "Busy", load: 8, capacity: 9, detail: "Toronto", joined: "2022-04-04" },
  { id: "h10", kind: "human", name: "Kenji Arai", email: "kenji.arai@luminadigital.example", role: "Project Manager", accessRole: "Manager", department: "Operations", skills: ["Planning", "Client calls", "Reporting", "Scheduling"], permissions: ["client-contact"], status: "Active", load: 5, capacity: 8, detail: "Osaka", joined: "2021-01-25" },
  { id: "h11", kind: "human", name: "Zainab Okafor", email: "zainab.okafor@luminadigital.example", role: "UX Designer", accessRole: "Project Employee", department: "Design", skills: ["Design", "Content"], permissions: [], status: "Active", load: 4, capacity: 6, detail: "Lagos", joined: "2023-07-03" },
  { id: "h12", kind: "human", name: "Rahul Verma", email: "rahul.verma@luminadigital.example", role: "DevOps Engineer", accessRole: "Project Employee", department: "Development", skills: ["Deployments", "Monitoring"], permissions: ["deploy"], status: "Active", load: 4, capacity: 7, detail: "Pune", joined: "2022-10-17" },
  { id: "h13", kind: "human", name: "Farah Siddiqui", email: "farah.siddiqui@luminadigital.example", role: "Accounts Executive", accessRole: "Finance Employee", department: "Finance", skills: ["Invoicing"], permissions: ["send-invoice"], status: "Active", load: 3, capacity: 7, detail: "Hyderabad", joined: "2024-02-12" },
  { id: "h14", kind: "human", name: "Owen Castellano", email: "owen.castellano@luminadigital.example", role: "Operations Coordinator", accessRole: "Project Employee", department: "Operations", skills: ["Scheduling", "Planning", "Reporting"], permissions: [], status: "Active", load: 3, capacity: 8, detail: "Lisbon", joined: "2024-06-03" },
  { id: "h15", kind: "human", name: "Meera Pillai", email: "meera.pillai@luminadigital.example", role: "Support Specialist", accessRole: "Support Employee", department: "Support", skills: ["Support triage"], permissions: ["client-contact"], status: "Active", load: 4, capacity: 9, detail: "Kochi", joined: "2024-09-09" },
];

const action = (key: string, label: string, needsApproval = false, enabled = true): AiAction => ({ key, label, enabled, needsApproval });

export const agents: Worker[] = [
  {
    id: "a1", kind: "ai", name: "AI Lead Assistant", role: "Analyses, categorises and scores incoming leads", department: "Sales",
    skills: ["Lead qualification", "Lead follow-up"], permissions: ["read-leads", "score-leads", "update-lead"], status: "Active", load: 9, capacity: 30,
    detail: "Reads each new enquiry, sorts it by industry and need, and gives it a score so sales knows who to call first.", successRate: 94, tasksCompleted: 312,
    responsibilities: ["Check new leads for missing details", "Spot duplicate enquiries", "Categorise leads by industry and need", "Score leads and suggest a salesperson"],
    allowedActions: [action("read-leads", "Read lead details"), action("score-leads", "Score and categorise leads"), action("update-lead", "Update lead stage"), action("assign-lead", "Assign a lead to a salesperson", true, false)],
    modules: ["clients", "tasks"], workflowIds: ["w1"],
  },
  {
    id: "a2", kind: "ai", name: "AI Follow-up Assistant", role: "Prepares customer follow-up messages and reminders", department: "Sales",
    skills: ["Client follow-up", "Lead follow-up"], permissions: ["draft-message", "client-contact", "create-reminder"], status: "Active", load: 6, capacity: 25,
    detail: "Drafts follow-up emails and payment reminders, and nudges the owner when a reply is overdue.", successRate: 91, tasksCompleted: 248,
    responsibilities: ["Draft follow-up emails for leads and clients", "Prepare payment reminders", "Remind owners about overdue follow-ups"],
    allowedActions: [action("draft-message", "Draft messages"), action("create-reminder", "Create reminders"), action("client-contact", "Send messages to customers", true)],
    modules: ["clients", "finance", "tasks"], workflowIds: ["w1", "w2"],
  },
  {
    id: "a3", kind: "ai", name: "AI Support Assistant", role: "Categorises support tickets and suggests responses", department: "Support",
    skills: ["Support triage"], permissions: ["read-tickets", "categorise-ticket", "draft-reply"], status: "Active", load: 14, capacity: 40,
    detail: "Sorts incoming tickets, suggests a priority and the right person, and drafts a reply for an employee to approve.", successRate: 89, tasksCompleted: 521,
    responsibilities: ["Categorise new tickets", "Suggest a priority", "Draft possible responses", "Recommend a support employee"],
    allowedActions: [action("read-tickets", "Read tickets"), action("categorise-ticket", "Categorise and prioritise tickets"), action("draft-reply", "Draft customer replies"), action("client-contact", "Send replies to customers", true, false)],
    modules: ["support", "clients"], workflowIds: ["w3"],
  },
  {
    id: "a4", kind: "ai", name: "AI Scheduling Assistant", role: "Helps with meetings, schedules and reminders", department: "Operations",
    skills: ["Scheduling"], permissions: ["read-calendar", "propose-meeting", "create-reminder"], status: "Active", load: 4, capacity: 20,
    detail: "Finds meeting slots, prepares invites and reminds people about upcoming calls and deadlines.", successRate: 96, tasksCompleted: 174,
    responsibilities: ["Suggest meeting times", "Prepare meeting invites", "Send internal reminders before deadlines"],
    allowedActions: [action("read-calendar", "Read team calendars"), action("propose-meeting", "Propose meeting times"), action("create-reminder", "Create reminders"), action("send-invite", "Send invites to customers", true)],
    modules: ["tasks", "projects", "clients"], workflowIds: ["w4"],
  },
  {
    id: "a5", kind: "ai", name: "AI Reporting Assistant", role: "Prepares business summaries and performance reports", department: "Operations",
    skills: ["Reporting"], permissions: ["read-reports", "build-report"], status: "Paused", load: 0, capacity: 20,
    detail: "Compiles weekly client status reports and monthly performance summaries from workspace data.", successRate: 93, tasksCompleted: 96,
    responsibilities: ["Compile weekly client status reports", "Summarise sales, finance and support numbers", "Flag unusual changes for a manager"],
    allowedActions: [action("read-reports", "Read workspace numbers"), action("build-report", "Build reports"), action("share-report", "Share reports with customers", true, false)],
    modules: ["reports", "projects", "finance"], workflowIds: ["w5"],
  },
];

export const workers: Worker[] = [...humans, ...agents];

/** Canned outcomes used to simulate AI assistant activity — no real integrations are called. */
export const simulatedAgentActions: { agentId: string; text: string; failed?: boolean }[] = [
  { agentId: "a1", text: "scored 3 new leads from the website form and suggested Jonas Whitlock for two of them" },
  { agentId: "a3", text: "categorised 4 new tickets and drafted replies for 2 password questions" },
  { agentId: "a2", text: "prepared follow-up messages for 5 leads that have been quiet for a week" },
  { agentId: "a4", text: "could not find a shared slot for the Atlas Freight kickoff — needs a person to pick a time", failed: true },
  { agentId: "a2", text: "drafted payment reminders for 2 overdue invoices" },
  { agentId: "a1", text: "flagged a duplicate enquiry from Kestrel Outdoor" },
  { agentId: "a3", text: "could not categorise ticket SUP-316 — the description was unclear", failed: true },
  { agentId: "a4", text: "prepared invites for next week's client check-ins" },
];
