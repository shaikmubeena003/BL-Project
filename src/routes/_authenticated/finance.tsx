import { createFileRoute } from "@tanstack/react-router";

import { SectionPage, type Column } from "@/components/app/section-page";
import { StatusBadge } from "@/components/app/ui";
import { clients } from "@/data/clients";
import { invoices } from "@/data/finance";
import type { Invoice, InvoiceStatus } from "@/data/types";
import { formatCurrency } from "@/lib/format";
import { invoiceTotal } from "@/lib/selectors";

export const Route = createFileRoute("/_authenticated/finance")({
  head: () => ({
    meta: [
      { title: "Finance and Invoices — WORKFORCE AI" },
      { name: "description", content: "Invoices, payments and what is still owed across your clients." },
      { property: "og:title", content: "Finance and Invoices — WORKFORCE AI" },
      { property: "og:description", content: "Invoices, payments and what is still owed across your clients." },
    ],
  }),
  component: FinancePage,
});

const clientName = (clientId: string) => clients.find((c) => c.id === clientId)?.company ?? clientId;
const totalByStatus = (rows: Invoice[], status: InvoiceStatus) =>
  formatCurrency(rows.filter((r) => r.status === status).reduce((s, r) => s + invoiceTotal(r), 0));

const columns: Column<Invoice>[] = [
  { header: "Invoice", cell: (i) => <span className="font-medium">{i.id}</span> },
  { header: "Client", cell: (i) => clientName(i.clientId) },
  { header: "Amount", cell: (i) => <span className="tabular-nums">{formatCurrency(invoiceTotal(i))}</span> },
  { header: "Issued", cell: (i) => i.issued, className: "hidden md:table-cell" },
  { header: "Due", cell: (i) => i.due, className: "hidden sm:table-cell" },
  { header: "Status", cell: (i) => <StatusBadge status={i.status} /> },
];

function FinancePage() {
  return (
    <SectionPage
      title="Finance and Invoices"
      description="Track what has been billed, paid and is still outstanding."
      initialRows={invoices}
      columns={columns}
      searchText={(i) => `${i.id} ${clientName(i.clientId)} ${i.description}`}
      filter={{ label: "Statuses", options: ["Paid", "Sent", "Partially Paid", "Overdue", "Draft"], value: (i) => i.status }}
      stats={(rows) => [
        { label: "Paid", value: totalByStatus(rows, "Paid") },
        { label: "Awaiting payment", value: totalByStatus(rows, "Sent") },
        { label: "Overdue", value: totalByStatus(rows, "Overdue") },
        { label: "Drafts", value: String(rows.filter((r) => r.status === "Draft").length) },
      ]}
      add={{
        label: "New invoice",
        fields: [
          { name: "description", label: "Description", placeholder: "Monthly retainer" },
          { name: "amount", label: "Amount (USD)", placeholder: "4500" },
        ],
        create: (v): Invoice => {
          const id = `INV-${2043 + Math.floor(Math.random() * 900)}`;
          return {
            id,
            clientId: clients[0]?.id ?? "c1",
            issued: "2026-12-10",
            due: "2026-12-24",
            description: v["description"] || "Services",
            items: [{ id: `${id}-1`, description: v["description"] || "Services", quantity: 1, unitPrice: Number(v["amount"]) || 0 }],
            taxRate: 0,
            status: "Draft",
          };
        },
      }}
    />
  );
}
