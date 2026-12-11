import type { Invoice, InvoiceItem, Payment } from "./types";

export const monthlyRevenue = [
  { month: "Jul", revenue: 84200, expenses: 61500 },
  { month: "Aug", revenue: 91800, expenses: 63200 },
  { month: "Sep", revenue: 88400, expenses: 62100 },
  { month: "Oct", revenue: 102300, expenses: 66800 },
  { month: "Nov", revenue: 109700, expenses: 68400 },
  { month: "Dec", revenue: 118600, expenses: 70200 },
];

export const paymentMethods = ["Bank transfer", "Card", "UPI", "Cheque"];

const one = (id: string, description: string, unitPrice: number): InvoiceItem[] => [{ id: `${id}-1`, description, quantity: 1, unitPrice }];

// Sample invoices carry no tax so totals match the contract values shown elsewhere.
export const invoices: Invoice[] = [
  { id: "INV-2042", clientId: "c11", issued: "2026-12-10", due: "2026-12-24", description: "Hosting renewal", items: one("INV-2042", "Annual hosting and maintenance", 1800), taxRate: 0, status: "Draft" },
  { id: "INV-2041", clientId: "c4", issued: "2026-12-01", due: "2026-12-15", description: "December retainer", items: one("INV-2041", "Ops console — December", 24000), taxRate: 0, status: "Sent" },
  { id: "INV-2040", clientId: "c1", issued: "2026-12-01", due: "2026-12-15", description: "December retainer", items: one("INV-2040", "Portal v2 — December", 18500), taxRate: 0, status: "Paid" },
  { id: "INV-2039", clientId: "c6", issued: "2026-12-01", due: "2026-12-15", description: "December retainer", items: one("INV-2039", "LMS upgrade — December", 11200), taxRate: 0, status: "Partially Paid" },
  { id: "INV-2038", clientId: "c3", issued: "2026-12-01", due: "2026-12-15", description: "December retainer", items: one("INV-2038", "Website rebuild — December", 9400), taxRate: 0, status: "Paid" },
  { id: "INV-2037", clientId: "c5", issued: "2026-11-20", due: "2026-12-04", description: "November retainer", items: one("INV-2037", "App maintenance — November", 7800), taxRate: 0, status: "Overdue" },
  { id: "INV-2036", clientId: "c2", issued: "2026-11-15", due: "2026-11-29", description: "November retainer", items: one("INV-2036", "Social retainer — November", 6200), taxRate: 0, status: "Paid" },
  { id: "INV-2035", clientId: "c11", issued: "2026-11-10", due: "2026-11-24", description: "Portfolio site — final instalment", items: one("INV-2035", "Portfolio site build, final 50%", 5400), taxRate: 0, status: "Overdue" },
  { id: "INV-2034", clientId: "c4", issued: "2026-11-01", due: "2026-11-15", description: "November retainer", items: one("INV-2034", "Ops console — November", 24000), taxRate: 0, status: "Paid" },
  { id: "INV-2033", clientId: "c1", issued: "2026-11-01", due: "2026-11-15", description: "November retainer", items: one("INV-2033", "Portal v2 — November", 18500), taxRate: 0, status: "Paid" },
];

export const payments: Payment[] = [
  { id: "pay-1", invoiceId: "INV-2040", clientId: "c1", amount: 18500, date: "2026-12-08", method: "Bank transfer" },
  { id: "pay-2", invoiceId: "INV-2038", clientId: "c3", amount: 9400, date: "2026-12-05", method: "Card" },
  { id: "pay-3", invoiceId: "INV-2039", clientId: "c6", amount: 5000, date: "2026-12-07", method: "Bank transfer", note: "First part, balance promised by Dec 15" },
  { id: "pay-4", invoiceId: "INV-2036", clientId: "c2", amount: 6200, date: "2026-11-27", method: "UPI" },
  { id: "pay-5", invoiceId: "INV-2034", clientId: "c4", amount: 24000, date: "2026-11-14", method: "Bank transfer" },
  { id: "pay-6", invoiceId: "INV-2033", clientId: "c1", amount: 18500, date: "2026-11-12", method: "Bank transfer" },
];
