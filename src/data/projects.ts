import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "p1", name: "Portal v2", clientId: "c1", managerId: "h10", teamIds: ["h2", "h3", "h4", "h12"], startDate: "2026-09-01", deadline: "2027-01-30", budget: 148000, progress: 72, status: "At Risk",
    description: "Rebuild of the Northwind customer portal with faster checkout and shipment tracking.",
    milestones: [
      { id: "p1-m1", title: "Design sign-off", dueDate: "2026-09-25", status: "Done" },
      { id: "p1-m2", title: "Checkout rebuilt", dueDate: "2026-12-05", status: "Delayed" },
      { id: "p1-m3", title: "User acceptance testing", dueDate: "2027-01-12", status: "Upcoming" },
      { id: "p1-m4", title: "Go-live", dueDate: "2027-01-30", status: "Upcoming" },
    ],
    files: [
      { id: "p1-f1", name: "Portal v2 scope.pdf", size: "1.2 MB", addedBy: "Kenji Arai", addedAt: "2026-09-02" },
      { id: "p1-f2", name: "Checkout flows.fig", size: "8.4 MB", addedBy: "Zainab Okafor", addedAt: "2026-09-20" },
    ],
  },
  {
    id: "p2", name: "Website rebuild", clientId: "c3", managerId: "h10", teamIds: ["h3", "h11"], startDate: "2026-10-12", deadline: "2027-02-15", budget: 64000, progress: 45, status: "On Track",
    description: "New listings website for Harbor & Pine Realty with faster photo uploads.",
    milestones: [
      { id: "p2-m1", title: "Homepage concepts", dueDate: "2026-12-14", status: "Upcoming" },
      { id: "p2-m2", title: "Listings pages built", dueDate: "2027-01-18", status: "Upcoming" },
    ],
    files: [{ id: "p2-f1", name: "Brand guidelines.pdf", size: "3.1 MB", addedBy: "Grace Tolland", addedAt: "2026-10-14" }],
  },
  {
    id: "p3", name: "Ops console", clientId: "c4", managerId: "h1", teamIds: ["h2", "h12", "h4"], startDate: "2026-08-03", deadline: "2026-12-22", budget: 192000, progress: 88, status: "On Track",
    description: "Operations console for Fenwick's factory floor with tenant permissions and uptime monitoring.",
    milestones: [
      { id: "p3-m1", title: "Monitoring live", dueDate: "2026-12-04", status: "Done" },
      { id: "p3-m2", title: "Tenant permissions released", dueDate: "2026-12-16", status: "Upcoming" },
    ],
    files: [{ id: "p3-f1", name: "Permissions matrix.xlsx", size: "240 KB", addedBy: "Ananya Rao", addedAt: "2026-11-10" }],
  },
  {
    id: "p4", name: "LMS upgrade", clientId: "c6", managerId: "h10", teamIds: ["h3", "h4"], startDate: "2026-10-01", deadline: "2026-12-18", budget: 58000, progress: 80, status: "On Track",
    description: "Upgrade Juniper Learning's course platform to release 4.2.",
    milestones: [
      { id: "p4-m1", title: "Regression suite green", dueDate: "2026-12-11", status: "Upcoming" },
      { id: "p4-m2", title: "Release 4.2 shipped", dueDate: "2026-12-18", status: "Upcoming" },
    ],
    files: [],
  },
  {
    id: "p5", name: "Social retainer", clientId: "c2", managerId: "h5", teamIds: ["h7", "h11"], startDate: "2026-07-01", deadline: "2027-06-30", budget: 74400, progress: 46, status: "On Track",
    description: "Monthly social content and campaigns for Brightleaf Dental.",
    milestones: [{ id: "p5-m1", title: "January calendar approved", dueDate: "2026-12-19", status: "Upcoming" }],
    files: [],
  },
  {
    id: "p6", name: "Renewal 2027", clientId: "c5", managerId: "h5", teamIds: ["h6"], startDate: "2026-11-17", deadline: "2026-12-20", budget: 12000, progress: 35, status: "At Risk",
    description: "Prepare and agree Cobalt Fitness Group's 2027 renewal.",
    milestones: [
      { id: "p6-m1", title: "Proposal sent", dueDate: "2026-12-08", status: "Delayed" },
      { id: "p6-m2", title: "Contract signed", dueDate: "2026-12-20", status: "Upcoming" },
    ],
    files: [],
  },
  {
    id: "p7", name: "Atlas discovery", clientId: "c7", managerId: "h10", teamIds: ["h1", "h6"], startDate: "2026-12-07", deadline: "2027-01-09", budget: 18000, progress: 10, status: "Planning",
    description: "Discovery and scoping for Atlas Freight's dispatch system.",
    milestones: [{ id: "p7-m1", title: "Kickoff call", dueDate: "2026-12-11", status: "Upcoming" }],
    files: [],
  },
];
