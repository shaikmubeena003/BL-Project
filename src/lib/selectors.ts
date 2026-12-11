import { SAMPLE_TODAY } from "@/data/today";
import type { Invoice, InvoiceStatus, Payment, Task, Ticket } from "@/data/types";

// Pure helpers shared by every module so counts agree across screens.

export const isTaskOpen = (task: Task) => task.status !== "Completed";
export const isTaskOverdue = (task: Task) => isTaskOpen(task) && task.dueDate < SAMPLE_TODAY;

export const addDays = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
export const daysUntil = (iso: string, from = SAMPLE_TODAY) =>
  Math.round((new Date(`${iso}T00:00:00Z`).getTime() - new Date(`${from}T00:00:00Z`).getTime()) / 86_400_000);

export const invoiceSubtotal = (invoice: Invoice) => invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
export const invoiceTax = (invoice: Invoice) => Math.round(invoiceSubtotal(invoice) * invoice.taxRate) / 100;
export const invoiceTotal = (invoice: Invoice) => invoiceSubtotal(invoice) + invoiceTax(invoice);
export const invoicePaid = (invoice: Invoice, payments: Payment[]) =>
  payments.filter((p) => p.invoiceId === invoice.id).reduce((sum, p) => sum + p.amount, 0);
export const invoiceBalance = (invoice: Invoice, payments: Payment[]) =>
  invoice.status === "Cancelled" || invoice.status === "Draft" ? 0 : Math.max(invoiceTotal(invoice) - invoicePaid(invoice, payments), 0);

/** Status an issued invoice should have given what has been paid. Draft and Cancelled never change by themselves. */
export function invoiceStatusFor(invoice: Invoice, payments: Payment[]): InvoiceStatus {
  if (invoice.status === "Draft" || invoice.status === "Cancelled") return invoice.status;
  const paid = invoicePaid(invoice, payments);
  if (paid >= invoiceTotal(invoice)) return "Paid";
  if (invoice.due < SAMPLE_TODAY) return "Overdue";
  return paid > 0 ? "Partially Paid" : "Sent";
}

export const isTicketOpen = (ticket: Ticket) => ticket.status !== "Resolved" && ticket.status !== "Closed";
export const isTicketOverdue = (ticket: Ticket) => isTicketOpen(ticket) && ticket.due < SAMPLE_TODAY;
