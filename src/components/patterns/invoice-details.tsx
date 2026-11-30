import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Invoice details, read-only: the invoice's own facts (number, invoice date, due date) as one card of label and value.
 * One implementation for the contractor's sent invoice (pfm-launch/PfmInvoiceWorkspace) and the reviewers' panel
 * (pfm-review/EnteredDetails).
 */
export interface InvoiceDetailsProps { items: [label: string, value: React.ReactNode][]; columns?: 2 | 3; className?: string }

export function InvoiceDetails({ items, columns = 3, className }: InvoiceDetailsProps) {
  return (
    <dl className={cn("grid gap-x-4 gap-y-3 rounded-lg border border-border/40 bg-card px-4 py-3 text-sm", columns === 2 ? "grid-cols-2" : "grid-cols-3", className)}>
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{k}</dt>
          <dd className="mt-0.5 truncate tabular-nums text-foreground">{v || "\u2014"}</dd>
        </div>
      ))}
    </dl>
  );
}
