import * as React from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StatusPill, statusTone as statusToneOf, type StatusTone } from "@/components/patterns/status-pill";

/**
 * Pay Dashboard tabs — To do | In progress | Done, the tabbed list on the contractor's, the employee's and Cadana's
 * contractor dashboards (consistency pass, 22 Nov). Verbatim from the prototype:
 *   StatusFilterTab   shared/F63_InvoiceApprovals F63_STATUS_FILTER (underline tabs, 13 screens)
 *   ReasonNote        shared/F63_InvoiceApprovals F63_ReasonNote (who returned it and why, 8 screens)
 *   StatusPill        the shared pattern, patterns/status-pill (was PayDashboardTabs PILL / PILL_TONE)
 *   PayDashboardTabs  pay-dashboard/PayDashboardTabs (without the ?view=tabs switch)
 */

/** Underline tab classes: the status filter above every list and table */
export const statusFilterTab = (active: boolean) => cn(
  "whitespace-nowrap border-b-2 pb-0.5 text-xs transition-colors",
  active ? "border-primary/80 font-medium text-primary/90" : "border-transparent text-muted-foreground hover:text-foreground",
);

/* The pill is the shared StatusPill pattern (src/components/patterns/status-pill.tsx) */
export { StatusPill, STATUS_TONE, statusTone, type StatusTone } from "@/components/patterns/status-pill";

export function ReasonNote({ who, text, className }: { who: string; text: string; className?: string }) {
  return (
    <p className={`rounded-md border-l-2 border-destructive/60 bg-destructive/[0.04] px-3 py-2 text-xs text-foreground ${className || ""}`}><span className="font-medium">{who}:</span> {text}</p>
  );
}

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
    <section className="rounded-xl border border-border/40 bg-card/20 p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-3">
        <div role="tablist" aria-label={label} className="flex items-center gap-4">
          {tabs.map(([k, name, list]) => (
            <button key={k} type="button" role="tab" aria-selected={cur === k} onClick={() => setTab(k)} className={statusFilterTab(cur === k)}>
              {name} <span className="tabular-nums">{list.length}</span>
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" className="space-y-2">
        {shown.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border/50 px-4 py-6 text-center text-sm text-muted-foreground">{empty[cur]}</p>
        ) : shown.map((r) => (
          <div key={r.key} className={cn("rounded-lg border transition-colors", (r.tag?.tone || (r.tag && statusToneOf(r.tag.label))) === "danger" ? "border-destructive/20 bg-destructive/[0.03]" : "border-border/30 bg-card")}>
            <div role={r.cta || !r.onClick ? undefined : "button"} tabIndex={r.cta || !r.onClick ? undefined : 0} onClick={r.cta ? undefined : r.onClick}
              onKeyDown={(e) => { if (!r.cta && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); r.onClick?.(); } }}
              className={cn("group flex w-full items-center gap-3 px-3 py-2.5 text-left", !r.cta && r.onClick && "cursor-pointer rounded-lg hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
              <span className="flex min-w-0 flex-1 items-center gap-2 pr-2">
                <span className="shrink-0 truncate text-xs font-semibold text-foreground">{r.title}</span>
                <span className="hidden shrink-0 text-xs text-muted-foreground/40 sm:inline">·</span>
                <span className="hidden min-w-0 flex-1 truncate text-xs text-muted-foreground sm:inline">{r.meta}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-sm font-medium tabular-nums text-foreground">{r.amount}</span>
              {r.tag && <StatusPill tone={r.tag.tone}>{r.tag.label}</StatusPill>}
              {r.cta ? <Button size="sm" onClick={r.onClick} className="h-7 shrink-0 min-w-[104px] text-xs">{r.cta}</Button>
                : r.onClick ? <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/50 group-hover:text-muted-foreground" /> : null}
            </div>
            {r.note && <p className="-mt-0.5 px-3 pb-2.5 text-xs text-muted-foreground">{r.note}</p>}
            {r.reason && <ReasonNote className="mx-3 mb-3" who={r.reason.who} text={r.reason.text} />}
          </div>
        ))}
      </div>
    </section>
  );
}
