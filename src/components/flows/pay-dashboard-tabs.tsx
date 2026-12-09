import * as React from "react";
import { cn } from "@/lib/utils";
import { type StatusTone } from "@/components/patterns/status-pill";
import { RowItem } from "@/components/patterns/row-item";
import { ReasonNotice } from "@/components/patterns/reason-notice";
import { UnderlineTabs } from "@/components/patterns/tabs";

/**
 * Pay Dashboard tabs — To do | In progress | Done, the tabbed list on the contractor's, the employee's and Cadana's
 * contractor dashboards (consistency pass, 22 Nov). Verbatim from the prototype:
 *   StatusFilterTab   shared/F63_InvoiceApprovals F63_STATUS_FILTER (underline tabs, 13 screens)
 *   ReasonNote        shared/F63_InvoiceApprovals F63_ReasonNote (who returned it and why, 8 screens)
 *   StatusPill        the shared pattern, patterns/status-pill (was PayDashboardTabs PILL / PILL_TONE)
 *   PayDashboardTabs  pay-dashboard/PayDashboardTabs, its newest version (&rowstatus=1, 30 Nov): Underline tabs +
 *                     Row item, as DPD07 (without the ?view=tabs switch)
 */

/** Underline tab classes: the status filter above every list and table */
export const statusFilterTab = (active: boolean) => cn(
  "whitespace-nowrap border-b-2 pb-0.5 text-xs transition-colors",
  active ? "border-primary/80 font-medium text-primary/90" : "border-transparent text-muted-foreground hover:text-foreground",
);

/* The pill is the shared StatusPill pattern (src/components/patterns/status-pill.tsx) */
export { StatusPill, STATUS_TONE, statusTone, type StatusTone } from "@/components/patterns/status-pill";

/** The reason notice is the shared Components/Reason notice */
export const ReasonNote = ReasonNotice;

export type PayTab = "todo" | "processing" | "paid";
export interface PayTabRow {
  key: string;
  title: string;
  /** Number, when sent, pay date: one line, joined with " · " */
  meta: string;
  amount: string;
  tag?: { label: string; tone?: StatusTone };
  /** One button while it's theirs to act; else the row opens with a chevron */
  cta?: string;
  onClick?: () => void;
  /** One plain line under the row */
  note?: string;
  /** Who returned it (or what went wrong), and why */
  reason?: { who: string; text: string };
}

export function PayDashboardTabs({ todo, processing, done, initial, empty, label = "Your invoices" }: {
  todo: PayTabRow[]; processing: PayTabRow[]; done: PayTabRow[];
  initial?: PayTab;
  empty: Record<PayTab, string>;
  label?: string;
}) {
  const [tab, setTab] = React.useState<PayTab | null>(null);
  const tabs = [["todo", "To do", todo], ["processing", "In progress", processing], ["paid", "Done", done]] as const;
  const cur: PayTab = tab ?? initial ?? (todo.length ? "todo" : processing.length ? "processing" : "paid");
  const shown = cur === "todo" ? todo : cur === "processing" ? processing : done;
  return (
    <section data-ds="design-system-payout-invoice-tabs--payout-invoice-tabs" className="rounded-xl border border-border/40 bg-card/20 p-4 sm:p-5">
      <div className="mb-4">
        <UnderlineTabs label={label} value={cur} onChange={(v) => setTab(v as PayTab)} items={tabs.map(([k, name, list]) => ({ value: k, label: name, count: list.length }))} />
      </div>
      <div role="tabpanel" className="space-y-2">
        {shown.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border/50 px-4 py-6 text-center text-sm text-muted-foreground">{empty[cur]}</p>
        ) : shown.map((r) => (
          <RowItem key={r.key} title={r.title} meta={r.meta} amount={r.amount} status={r.tag && { label: r.tag.label, tone: r.tag.tone }}
            action={r.cta ? { label: r.cta, onClick: r.onClick } : undefined} onOpen={r.onClick} note={r.note} reason={r.reason} />
        ))}
      </div>
    </section>
  );
}
