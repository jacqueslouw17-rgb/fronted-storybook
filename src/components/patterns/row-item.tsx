import * as React from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StatusText, type StatusTone } from "./status-pill";
import { ReasonNotice } from "./reason-notice";

/**
 * Row item (30 Nov): one row of a list (invoices, payouts, batches, requests). The reference is DPD07: a white row, its
 * title and meta on the left, then the amount, the status as coloured text, and one button while it's the viewer's to act
 * (else a chevron and the whole row opens). A row never turns red or green: a failed or returned row says why in its
 * reason notice, inside the row.
 * Adaptive: below 640px the row stacks: title and meta, then amount and status, then the action as a full-width button
 * (an easy tap target), so nothing is squeezed or cut off.
 */
export interface RowItemProps {
  title: string;
  /** Number, dates: one line, joined with " · " */
  meta?: string;
  amount?: string;
  status?: { label: string; tone?: StatusTone };
  /** The one thing to do now; the row itself doesn't open while there is one */
  action?: { label: string; onClick?: () => void };
  /** The row opens (a chevron shows) */
  onOpen?: () => void;
  /** One plain line under the row */
  note?: React.ReactNode;
  /** Who returned it, or what went wrong, and why */
  reason?: { who: string; text: string };
  /** Anything else on the right before the action (a tag, a menu) */
  extra?: React.ReactNode;
  testId?: string;
  className?: string;
}

export function RowItem({ title, meta, amount, status, action, onOpen, note, reason, extra, testId, className }: RowItemProps) {
  const opens = !action && !!onOpen;
  return (
    <div data-ds="design-system-row-item--row-item-page" data-testid={testId} className={cn("rounded-lg border border-border/30 bg-card transition-colors", className)}>
      <div role={opens ? "button" : undefined} tabIndex={opens ? 0 : undefined} onClick={opens ? onOpen : undefined}
        onKeyDown={opens ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen?.(); } } : undefined}
        className={cn("group flex w-full flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2.5 text-left sm:flex-nowrap", opens && "cursor-pointer rounded-lg hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
        <span className="flex w-full min-w-0 flex-col gap-0.5 sm:w-auto sm:flex-1 sm:flex-row sm:items-center sm:gap-2 sm:pr-2">
          <span className="truncate text-xs font-semibold text-foreground sm:shrink-0">{title}</span>
          {meta && <>
            <span aria-hidden className="hidden shrink-0 text-xs text-muted-foreground/40 sm:inline">·</span>
            <span className="min-w-0 truncate text-xs text-muted-foreground sm:flex-1">{meta}</span>
          </>}
        </span>
        {amount && <span className="shrink-0 whitespace-nowrap text-sm font-medium tabular-nums text-foreground">{amount}</span>}
        {status?.label && <StatusText tone={status.tone}>{status.label}</StatusText>}
        {extra}
        {action ? <Button size="sm" onClick={action.onClick} className="h-9 w-full shrink-0 text-xs sm:h-7 sm:w-auto sm:min-w-[104px]">{action.label}</Button>
          : opens ? <ChevronRight aria-hidden className="ml-auto h-4 w-4 shrink-0 sm:ml-0 text-muted-foreground/50 group-hover:text-muted-foreground" /> : null}
      </div>
      {note && <p className="-mt-0.5 px-3 pb-2.5 text-xs text-muted-foreground">{note}</p>}
      {reason && <ReasonNotice className="mx-3 mb-3" who={reason.who} text={reason.text} />}
    </div>
  );
}
