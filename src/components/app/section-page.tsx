import { Plus } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { PageHeader, StatGrid, type Stat } from "@/components/app/page";
import { EmptyState, Field, FilterSelect, SearchInput } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export type Column<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
};

type AddField = {
  name: string;
  label: string;
  placeholder?: string;
};

type SectionPageProps<T extends { id: string }> = {
  title: string;
  description: string;
  initialRows: T[];
  columns: Column<T>[];
  searchText: (row: T) => string;
  filter?: {
    label: string;
    options: string[];
    value: (row: T) => string;
  };
  stats?: (rows: T[]) => Stat[];
  add?: {
    label: string;
    fields: AddField[];
    create: (values: Record<string, string>) => T;
  };
};

export function SectionPage<T extends { id: string }>({
  title,
  description,
  initialRows,
  columns,
  searchText,
  filter,
  stats,
  add,
}: SectionPageProps<T>) {
  const [rows, setRows] = useState<T[]>(initialRows);
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const visible = rows.filter((row) => {
    const matchesFilter = !filter || selectedFilter === "all" || filter.value(row) === selectedFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || searchText(row).toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!add) return;
    const firstField = add.fields[0];
    if (firstField && !(values[firstField.name] ?? "").trim()) {
      toast.error(`Please enter ${firstField.label.toLowerCase()}`);
      return;
    }
    const created = add.create(values);
    setRows((current) => [created, ...current]);
    setValues({});
    setOpen(false);
    toast.success(`${add.label} added`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          add ? (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus /> {add.label}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{add.label}</DialogTitle>
                  <DialogDescription>Added for this demo session.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreate} className="space-y-4">
                  {add.fields.map((field) => (
                    <Field key={field.name} label={field.label} htmlFor={`add-${field.name}`}>
                      <Input
                        id={`add-${field.name}`}
                        value={values[field.name] ?? ""}
                        placeholder={field.placeholder}
                        onChange={(e) => setValues((cur) => ({ ...cur, [field.name]: e.target.value }))}
                      />
                    </Field>
                  ))}
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Save</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          ) : undefined
        }
      />

      {stats && <StatGrid stats={stats(rows)} />}

      <section className="rounded-xl border bg-card shadow-card">
        <div className="flex flex-wrap items-center gap-3 border-b p-4">
          <SearchInput value={query} onChange={setQuery} placeholder={`Search ${title.toLowerCase()}`} />
          {filter && (
            <FilterSelect
              label={filter.label}
              value={selectedFilter}
              onChange={setSelectedFilter}
              options={filter.options}
            />
          )}
        </div>
        {visible.length === 0 ? (
          <EmptyState title="No matching records" description="Try clearing the search or filter." />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col.header} className={col.className}>
                    {col.header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((col) => (
                    <TableCell key={col.header} className={col.className}>
                      {col.cell(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </div>
  );
}
