import type { Activity, AppNotification, Approval, AuditEntry, Invitation } from "./types";

export const activities: Activity[] = [
  { id: "ac1", actorName: "AI Support Assistant", actorKind: "ai", text: "categorised 12 overnight tickets and drafted 7 replies", time: "8 min ago", date: "2026-12-10", simulated: true, outcome: "success", workerId: "a3" },
  { id: "ac2", actorName: "Leila Haddad", actorKind: "human", text: "moved Solstice Hotels to Proposal Sent", time: "24 min ago", date: "2026-12-10", clientId: "c9", workerId: "h5" },
  { id: "ac3", actorName: "AI Scheduling Assistant", actorKind: "ai", text: "could not find a shared slot for the Atlas Freight kickoff", time: "41 min ago", date: "2026-12-10", simulated: true, outcome: "failed", workerId: "a4", clientId: "c7", projectId: "p7" },
  { id: "ac4", actorName: "Marcus Feld", actorKind: "human", text: "picked up “Fix checkout timeout on client portal”", time: "1 hr ago", date: "2026-12-10", taskId: "t1", projectId: "p1", workerId: "h2" },
  { id: "ac5", actorName: "AI Lead Assistant", actorKind: "ai", text: "scored Greyfield Architects and Paloma Foods as new leads", time: "2 hr ago", date: "2026-12-10", simulated: true, outcome: "success", workerId: "a1" },
  { id: "ac6", actorName: "Dev Kapoor", actorKind: "human", text: "closed the November books", time: "3 hr ago", date: "2026-12-10", workerId: "h8" },
  { id: "ac7", actorName: "AI Follow-up Assistant", actorKind: "ai", text: "drafted a payment reminder for Pixelgrain Studio", time: "Yesterday", date: "2026-12-09", simulated: true, outcome: "success", workerId: "a2", clientId: "c11" },
  { id: "ac8", actorName: "Kenji Arai", actorKind: "human", text: "marked “Checkout rebuilt” as delayed on Portal v2", time: "Yesterday", date: "2026-12-09", projectId: "p1", workerId: "h10" },
  { id: "ac9", actorName: "Hannah Brooks", actorKind: "human", text: "replied to Northwind Logistics on SUP-318", time: "Yesterday", date: "2026-12-09", ticketId: "SUP-318", clientId: "c1", workerId: "h9" },
];

export const approvals: Approval[] = [
  { id: "ap1", title: "Send payment reminder", detail: "The assistant drafted a polite reminder about INV-2035 ($5,400, 16 days overdue) and wants to email it.", requestedBy: "AI Follow-up Assistant", requestedById: "a2", risk: "Medium", related: "Pixelgrain Studio", requestedAt: "2026-12-10", status: "Pending", taskId: "t15", clientId: "c11" },
  { id: "ap2", title: "Reply to a pricing question", detail: "A reply quoting the standard build price is ready to send to Orchard Pay.", requestedBy: "AI Follow-up Assistant", requestedById: "a2", risk: "Medium", related: "Orchard Pay", requestedAt: "2026-12-10", status: "Pending", clientId: "c12" },
  { id: "ap3", title: "Send apology with a $320 service credit", detail: "Suggested reply to Cobalt Fitness Group after Tuesday's outage, offering a service credit.", requestedBy: "AI Support Assistant", requestedById: "a3", risk: "High", related: "Cobalt Fitness Group", requestedAt: "2026-12-09", status: "Pending", clientId: "c5" },
  { id: "ap4", title: "Invite customer to a kickoff call", detail: "Calendar invite for Friday 10:00 prepared for Atlas Freight Co.", requestedBy: "AI Scheduling Assistant", requestedById: "a4", risk: "Low", related: "Atlas Freight Co.", requestedAt: "2026-12-08", status: "Approved", clientId: "c7" },
];

export const notifications: AppNotification[] = [
  { id: "n1", kind: "overdue", title: "Task overdue", detail: "“Prepare renewal proposal” was due Dec 8.", time: "Today", read: false, to: "/tasks" },
  { id: "n2", kind: "approval", title: "Approval requested", detail: "AI Follow-up Assistant wants to send a payment reminder to Pixelgrain Studio.", time: "Today", read: false, to: "/ai-employees" },
  { id: "n3", kind: "ai-failed", title: "AI assistant could not finish", detail: "AI Scheduling Assistant could not find a slot for the Atlas Freight kickoff.", time: "41 min ago", read: false, to: "/ai-employees" },
  { id: "n4", kind: "milestone", title: "Milestone delayed", detail: "“Checkout rebuilt” on Portal v2 is past its date.", time: "Yesterday", read: false, to: "/projects" },
  { id: "n5", kind: "deadline", title: "Deadline approaching", detail: "“Kickoff call and scope notes” is due tomorrow.", time: "Today", read: true, to: "/tasks" },
  { id: "n6", kind: "assigned", title: "Task assigned", detail: "“Score this week's inbound leads” went to AI Lead Assistant.", time: "Today", read: true, to: "/tasks" },
];

export const invitations: Invitation[] = [
  { id: "inv1", name: "Carlos Mendes", email: "carlos.mendes@luminadigital.example", department: "Sales", role: "Sales Executive", accessRole: "Sales Employee", sentAt: "2026-12-08", status: "Pending" },
  { id: "inv2", name: "Ifeoma Chukwu", email: "ifeoma.chukwu@luminadigital.example", department: "Support", role: "Support Specialist", accessRole: "Support Employee", sentAt: "2026-12-05", status: "Pending" },
];

export const auditLog: AuditEntry[] = [
  { id: "au1", actor: "Leila Haddad", action: "moved Solstice Hotels to Proposal Sent", at: "2026-12-10 09:36" },
  { id: "au2", actor: "Dev Kapoor", action: "recorded a $5,000 payment on INV-2039", at: "2026-12-07 15:12" },
  { id: "au3", actor: "Ananya Rao", action: "paused AI Reporting Assistant", at: "2026-12-04 11:02" },
  { id: "au4", actor: "Kenji Arai", action: "invited Carlos Mendes to the workspace", at: "2026-12-08 10:20" },
  { id: "au5", actor: "Dev Kapoor", action: "changed Finance Employee permissions: can approve invoices", at: "2026-12-01 09:05" },
];

export const workloadByWeek = [
  { week: "Nov 9", human: 62, ai: 38 },
  { week: "Nov 16", human: 58, ai: 47 },
  { week: "Nov 23", human: 64, ai: 55 },
  { week: "Nov 30", human: 55, ai: 61 },
  { week: "Dec 7", human: 54, ai: 68 },
];
