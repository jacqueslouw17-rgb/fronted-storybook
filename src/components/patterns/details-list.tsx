import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Details list (30 Nov): label · value rows a person checks, read only (Payment information, Your details, a worker's
 * record). Storybook: Components/Read-only details card. Verbatim from GroupCard + ReviewRow (candidate-data-v2-3) as
 * F3v23_PaymentOnFileSection uses them. A row with no value is left out, never shown as a dash.
 * Adaptive: from 640px label left, value right on one line; below 640px the label sits above its value, both left, so a
 * long value (an IBAN, an address) gets the whole width.
 */
export function DetailsList({ title, rows, card = true, className, testId }: {
  title?: string;
  rows: [string, React.ReactNode][];
  /** In its own card (default), or bare inside another surface */
  card?: boolean;
  className?: string;
  testId?: string;
}) {
  const shown = rows.filter(([, v]) => (typeof v === "string" ? v.trim() : v != null && v !== false));
  return (
    <div data-ds="design-system-read-only-details-card--read-only-details-page" data-testid={testId}
      className={cn(card && "rounded-xl border border-border/30 bg-card/20 px-4 py-3", className)}>
      {title ? <div className="mb-1.5"><p className="text-xs font-semibold uppercase tracking-wide text-foreground/60">{title}</p></div> : null}
      <dl className="divide-y divide-border/20">
        {shown.map(([l, v]) => (
          <div key={l} className="flex flex-col gap-0.5 py-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <dt className="text-xs font-medium text-foreground/75">{l}</dt>
            <dd className="break-words text-xs text-foreground sm:text-right">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
