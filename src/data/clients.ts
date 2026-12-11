import type { Client, ClientAccount, LeadStage, TimelineEntry } from "./types";

export const leadStages: LeadStage[] = ["New Lead", "Qualified", "Contacted", "Meeting Scheduled", "Proposal Sent", "Negotiation", "Won", "Lost"];
/** Stages that count as an open deal. */
export const pipelineStages: LeadStage[] = ["New Lead", "Qualified", "Contacted", "Meeting Scheduled", "Proposal Sent", "Negotiation"];
export const leadSources = ["Website form", "Referral", "LinkedIn", "Event", "Cold outreach", "Existing client"];

export const onboardingSteps = ["Welcome call held", "Contract signed", "Billing details collected", "Team introduced", "Workspace access shared", "First project planned"];
export const requiredDocuments = ["Signed contract", "Tax registration", "Billing contact form", "Brand assets"];

const list = (prefix: string, labels: string[], doneCount: number) => labels.map((label, i) => ({ id: `${prefix}-${i + 1}`, label, done: i < doneCount }));

const note = (id: string, kind: TimelineEntry["kind"], text: string, by: string, date: string, ai = false): TimelineEntry => ({ id, kind, text, by, byKind: ai ? "ai" : "human", date, ...(ai ? { simulated: true } : {}) });

const account = (id: string, since: string, renewalDate: string, teamIds: string[], satisfaction: number, done = 6): ClientAccount => ({
  since,
  contractStart: since,
  renewalDate,
  contractTerm: "12 months, renews yearly",
  onboardingStatus: done >= 6 ? "Complete" : done > 0 ? "In progress" : "Not started",
  checklist: list(`${id}-ob`, onboardingSteps, done),
  documents: list(`${id}-doc`, requiredDocuments, Math.min(done, 4)),
  teamIds,
  satisfaction,
});

type Base = Omit<Client, "kind" | "stage" | "timeline" | "priority" | "createdAt"> & Partial<Pick<Client, "timeline" | "priority" | "createdAt">>;
const client = (base: Base, acc: ClientAccount): Client => ({ priority: "Medium", createdAt: acc.since, timeline: [], ...base, kind: "client", stage: "Won", account: acc });
const lead = (base: Base, stage: LeadStage): Client => ({ priority: "Medium", createdAt: "2026-11-20", timeline: [], ...base, kind: "lead", stage });

export const clients: Client[] = [
  client({ id: "c1", company: "Northwind Logistics", contact: "Elena Marsh", email: "elena.marsh@northwind.example", phone: "+1 415 555 0142", industry: "Logistics", source: "Referral", requirement: "Customer portal rebuild and ongoing support", value: 18500, ownerId: "h5", lastTouch: "2026-12-09",
    timeline: [note("c1-1", "call", "Call about the checkout timeout — promised a fix this week.", "Leila Haddad", "2026-12-09"), note("c1-2", "email", "Sent November delivery report.", "Kenji Arai", "2026-12-02")] }, account("c1", "2025-02-01", "2027-02-01", ["h10", "h2", "h3"], 78)),
  client({ id: "c2", company: "Brightleaf Dental", contact: "Dr. Omar Siddiqui", email: "omar@brightleafdental.example", phone: "+1 312 555 0187", industry: "Healthcare", source: "Website form", requirement: "Monthly social content and campaigns", value: 6200, ownerId: "h5", lastTouch: "2026-12-08" }, account("c2", "2025-07-01", "2027-06-30", ["h7", "h11"], 92)),
  client({ id: "c3", company: "Harbor & Pine Realty", contact: "Grace Tolland", email: "grace@harborpine.example", phone: "+1 206 555 0113", industry: "Real estate", source: "Referral", requirement: "New listings website", value: 9400, ownerId: "h10", lastTouch: "2026-12-10" }, account("c3", "2026-10-01", "2027-10-01", ["h10", "h3", "h11"], 85)),
  client({ id: "c4", company: "Fenwick Robotics", contact: "Igor Malek", email: "igor.malek@fenwick.example", phone: "+49 30 5550 199", industry: "Manufacturing", source: "Event", requirement: "Operations console for the factory floor", value: 24000, ownerId: "h1", lastTouch: "2026-12-07" }, account("c4", "2025-08-01", "2027-01-31", ["h1", "h2", "h12"], 88)),
  client({ id: "c5", company: "Cobalt Fitness Group", contact: "Naomi Pierce", email: "naomi@cobaltfitness.example", phone: "+1 646 555 0171", industry: "Wellness", source: "LinkedIn", requirement: "Member app maintenance and reporting", value: 7800, ownerId: "h5", lastTouch: "2026-12-05",
    timeline: [note("c5-1", "note", "Unhappy about Tuesday's outage and the wrong report totals. Renewal at risk.", "Leila Haddad", "2026-12-05")] }, account("c5", "2025-01-01", "2026-12-31", ["h5", "h9"], 61)),
  client({ id: "c6", company: "Juniper Learning", contact: "Samir Bose", email: "samir.bose@juniperlearning.example", phone: "+91 80 5550 1420", industry: "Education", source: "Referral", requirement: "Course platform upgrade", value: 11200, ownerId: "h10", lastTouch: "2026-12-09" }, account("c6", "2026-09-15", "2027-09-15", ["h10", "h4"], 90, 5)),
  lead({ id: "c7", company: "Atlas Freight Co.", contact: "Rita Vance", email: "rita.vance@atlasfreight.example", phone: "+1 713 555 0128", industry: "Logistics", source: "Referral", requirement: "Dispatch system discovery and build", value: 32000, priority: "High", ownerId: "h6", lastTouch: "2026-12-09", createdAt: "2026-10-28",
    deal: { proposal: "Discovery phase plus a 6-month build of the dispatch system", quoteValue: 32000, notes: "Asked for a 5% discount on a 12-month term. Legal reviewing our terms.", expectedClose: "2026-12-18" },
    timeline: [note("c7-1", "meeting", "Walked through the proposal with Rita and her operations lead.", "Jonas Whitlock", "2026-12-09"), note("c7-2", "ai-draft", "Drafted a follow-up email summarising the discount options.", "AI Follow-up Assistant", "2026-12-09", true)] }, "Negotiation"),
  lead({ id: "c8", company: "Meridian Legal", contact: "Paul Achebe", email: "p.achebe@meridianlegal.example", phone: "+44 20 5550 0164", industry: "Legal", source: "LinkedIn", requirement: "Client intake portal", value: 14500, ownerId: "h6", lastTouch: "2026-12-06", createdAt: "2026-11-02",
    deal: { proposal: "Client intake portal with document upload", quoteValue: 14500, notes: "Waiting for their partner meeting on Dec 15.", expectedClose: "2026-12-22" } }, "Negotiation"),
  lead({ id: "c9", company: "Solstice Hotels", contact: "Camille Roux", email: "camille.roux@solsticehotels.example", phone: "+33 1 5550 0177", industry: "Hospitality", source: "Event", requirement: "Booking site refresh for 6 hotels", value: 21000, priority: "High", ownerId: "h5", lastTouch: "2026-12-08", createdAt: "2026-11-10" }, "Proposal Sent"),
  lead({ id: "c10", company: "Tidewater Insurance", contact: "Ben Okoye", email: "ben.okoye@tidewater.example", phone: "+1 617 555 0155", industry: "Insurance", source: "Cold outreach", requirement: "Claims dashboard", value: 27500, ownerId: "h6", lastTouch: "2026-12-04", createdAt: "2026-11-12" }, "Proposal Sent"),
  client({ id: "c11", company: "Pixelgrain Studio", contact: "Mia Sandoval", email: "mia@pixelgrain.example", phone: "+1 503 555 0119", industry: "Media", source: "Website form", requirement: "Portfolio site and hosting", value: 5400, ownerId: "h6", lastTouch: "2026-12-03" }, account("c11", "2026-06-01", "2027-06-01", ["h3"], 70)),
  lead({ id: "c12", company: "Orchard Pay", contact: "Vikram Sethi", email: "vikram@orchardpay.example", phone: "+91 22 5550 1433", industry: "Fintech", source: "Website form", requirement: "Merchant onboarding app", value: 38000, priority: "High", ownerId: "h6", lastTouch: "2026-12-10", createdAt: "2026-11-25" }, "Meeting Scheduled"),
  lead({ id: "c13", company: "Lumen Clinics", contact: "Aisha Farouk", email: "aisha.farouk@lumenclinics.example", phone: "+971 4 555 0161", industry: "Healthcare", source: "Referral", requirement: "Appointment booking for 4 clinics", value: 12000, ownerId: "h5", lastTouch: "2026-12-02", createdAt: "2026-11-27" }, "Qualified"),
  lead({ id: "c14", company: "Greyfield Architects", contact: "Noah Lindgren", email: "noah@greyfield.example", phone: "+46 8 5550 0102", industry: "Architecture", source: "Website form", requirement: "Project showcase website", value: 8000, priority: "Low", ownerId: "h6", lastTouch: "2026-12-10", createdAt: "2026-12-10",
    timeline: [note("c14-1", "system", "Scored 72/100 — good fit, small budget.", "AI Lead Assistant", "2026-12-10", true)] }, "New Lead"),
  lead({ id: "c15", company: "Kestrel Outdoor", contact: "Daniela Cruz", email: "daniela@kestreloutdoor.example", phone: "+1 720 555 0136", industry: "Retail", source: "Website form", requirement: "Online store redesign", value: 6500, priority: "Low", ownerId: "h6", lastTouch: "2026-12-10", createdAt: "2026-12-08" }, "Contacted"),
  lead({ id: "c16", company: "Paloma Foods", contact: "Henry Abara", email: "henry.abara@palomafoods.example", phone: "+234 1 555 0148", industry: "Food & beverage", source: "LinkedIn", requirement: "Distributor ordering portal", value: 9800, ownerId: "h5", lastTouch: "2026-12-09", createdAt: "2026-12-09" }, "New Lead"),
  lead({ id: "c17", company: "Vantage Cycles", contact: "Lars Brandt", email: "lars@vantagecycles.example", phone: "+45 33 55 01 20", industry: "Retail", source: "Cold outreach", requirement: "Dealer locator app", value: 7200, priority: "Low", ownerId: "h6", lastTouch: "2026-11-21", createdAt: "2026-10-30" }, "Lost"),
];
