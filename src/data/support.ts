import type { MaintenanceItem, Ticket, TicketMessage } from "./types";

export const ticketCategories = ["Bug", "Account access", "Billing", "Performance", "How-to question", "Feature request"];

const first = (id: string, author: string, text: string, at: string): TicketMessage[] => [{ id: `${id}-m1`, kind: "customer", author, authorKind: "customer", text, at }];

export const tickets: Ticket[] = [
  { id: "SUP-318", subject: "Checkout times out for some users", clientId: "c1", description: "Around one in ten customers see a timeout at the payment step since Monday.", category: "Bug", priority: "Critical", assigneeId: "h9", created: "2026-12-09", responseDue: "2026-12-09", due: "2026-12-10", firstResponseAt: "2026-12-09", status: "In Progress",
    messages: [...first("SUP-318", "Elena Marsh", "Our customers can't complete checkout. This is costing us orders.", "2026-12-09"), { id: "SUP-318-m2", kind: "reply", author: "Hannah Brooks", authorKind: "human", text: "We've found the cause and a fix is in testing. I'll update you today.", at: "2026-12-09" }, { id: "SUP-318-m3", kind: "internal", author: "Hannah Brooks", authorKind: "human", text: "Linked to task “Fix checkout timeout on client portal”. Marcus is on it.", at: "2026-12-09" }] },
  { id: "SUP-317", subject: "Cannot reset password", clientId: "c6", description: "A teacher account does not receive the reset email.", category: "Account access", priority: "Low", assigneeId: "h15", created: "2026-12-10", responseDue: "2026-12-11", due: "2026-12-13", firstResponseAt: "2026-12-10", status: "Resolved",
    messages: first("SUP-317", "Samir Bose", "One of our teachers isn't getting the password reset email.", "2026-12-10") },
  { id: "SUP-316", subject: "Monthly report shows wrong totals", clientId: "c5", description: "November member totals in the report do not match the app.", category: "Bug", priority: "High", assigneeId: null, created: "2026-12-08", responseDue: "2026-12-09", due: "2026-12-11", status: "Open",
    messages: first("SUP-316", "Naomi Pierce", "The November report totals are off by about 200 members. Please check before our board meeting.", "2026-12-08"),
    aiSuggestion: { category: "Bug", priority: "High", draft: "Hi Naomi, thanks for flagging this. We're comparing the report with the app data now and will send corrected totals before your board meeting.", recommendedAssigneeId: "h9", reason: "Hannah has handled Cobalt's reporting tickets before and has the bug-fixing skill." } },
  { id: "SUP-315", subject: "Add a new staff login", clientId: "c2", description: "New receptionist needs access to the content calendar.", category: "Account access", priority: "Low", assigneeId: "h15", created: "2026-12-09", responseDue: "2026-12-10", due: "2026-12-12", firstResponseAt: "2026-12-09", status: "Closed",
    messages: first("SUP-315", "Dr. Omar Siddiqui", "Please add a login for our new receptionist.", "2026-12-09") },
  { id: "SUP-314", subject: "Listing photos upload slowly", clientId: "c3", description: "Uploading 30+ photos takes several minutes.", category: "Performance", priority: "Medium", assigneeId: "h3", created: "2026-12-08", responseDue: "2026-12-09", due: "2026-12-13", firstResponseAt: "2026-12-08", status: "Waiting for Customer",
    messages: [...first("SUP-314", "Grace Tolland", "Photo uploads are painfully slow for big listings.", "2026-12-08"), { id: "SUP-314-m2", kind: "reply", author: "Priya Nair", authorKind: "human", text: "Could you share one listing where this happens so we can test with the same photos?", at: "2026-12-08" }] },
  { id: "SUP-313", subject: "Question about invoice INV-2037", clientId: "c5", description: "Client asks why the November invoice includes a reporting fee.", category: "Billing", priority: "Medium", assigneeId: "h15", created: "2026-12-08", responseDue: "2026-12-09", due: "2026-12-12", status: "In Progress",
    messages: first("SUP-313", "Naomi Pierce", "Why is there a reporting fee on INV-2037?", "2026-12-08"),
    aiSuggestion: { category: "Billing", priority: "Medium", draft: "Hi Naomi, the reporting fee covers the monthly member report agreed in your contract. I've attached the relevant section — happy to talk it through.", recommendedAssigneeId: "h15", reason: "Meera has the lightest workload in Support." } },
  { id: "SUP-312", subject: "Dashboard alert emails not arriving", clientId: "c4", description: "Alert emails stopped after the monitoring change.", category: "Bug", priority: "High", assigneeId: "h12", created: "2026-12-07", responseDue: "2026-12-08", due: "2026-12-09", firstResponseAt: "2026-12-07", status: "In Progress",
    messages: first("SUP-312", "Igor Malek", "We stopped getting alert emails on Friday.", "2026-12-07") },
];

export const maintenance: MaintenanceItem[] = [
  { id: "mt1", title: "Security patches and dependency updates", clientId: "c1", assigneeId: "h12", date: "2026-12-14", frequency: "Monthly", status: "Scheduled" },
  { id: "mt2", title: "Database backup restore test", clientId: "c4", assigneeId: "h12", date: "2026-12-08", frequency: "Quarterly", status: "Overdue" },
  { id: "mt3", title: "Website performance check", clientId: "c3", assigneeId: "h3", date: "2026-12-17", frequency: "Monthly", status: "Scheduled" },
  { id: "mt4", title: "Platform version upgrade", clientId: "c6", assigneeId: "h4", date: "2026-12-10", frequency: "Twice a year", status: "In Progress" },
  { id: "mt5", title: "SSL certificate renewal", clientId: "c11", assigneeId: "h12", date: "2026-12-02", frequency: "Yearly", status: "Completed" },
];
