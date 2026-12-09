import * as React from "react";
import { SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/**
 * Invoice panel header: the drawer header with the person's name, flag, one subtitle line and the total, then the
 * panel's one notice slot. One implementation for the prototype's shared/F63_InvoicePanelHeader (as captured: the label
 * in capitals, TOTAL OWED / PROVISIONAL TOTAL), ux-consistency/UxInvoicePanelHeader (&ux=1: "Total", sentence case, the
 * state in the one line under it) and classification/ClassificationPanelHeader (a Notice in the slot).
 * Must sit inside a Sheet (it uses SheetTitle).
 */
export interface InvoicePanelHeaderProps {
  name: string;
  flag?: string;
  subtitle: string;
  /** "Total" on every invoice panel in the Latest version */
  totalLabel?: string;
  /** sentence (Latest, default) or upper (as captured before &ux=1) */
  labelCase?: "sentence" | "upper";
  total: string;
  /** One line under the label: "Paid on 31 Jan", "Provisional until approved" */
  note?: string;
  /** A DecisionLabel: "Approved by Kari Nilsen" */
  decision?: React.ReactNode;
  /** A Notice under the header, before the lines (what stops the next step) */
  notice?: React.ReactNode;
}

export function InvoicePanelHeader({ name, flag, subtitle, totalLabel = "Total", labelCase = "sentence", total, note, decision, notice }: InvoicePanelHeaderProps) {
  return (
    <>
      <SheetHeader data-ds="design-system-invoice-panel-header--invoice-panel-header-page" className="px-5 pt-4 pb-3 border-b border-border/30">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <SheetTitle className="text-base font-semibold text-foreground leading-tight truncate">{name}</SheetTitle>
            <span className="text-base shrink-0">{flag || ""}</span>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/20">
          <div>
            <p className={cn("text-xs font-medium", labelCase === "upper" ? "uppercase tracking-wider text-muted-foreground/50" : "text-muted-foreground")}>{totalLabel}</p>
            {note && <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>}
            {decision && <div className="mt-1">{decision}</div>}
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground tabular-nums tracking-tight">{total}</p>
          </div>
        </div>
        <SheetDescription className="sr-only">Pay breakdown details</SheetDescription>
      </SheetHeader>
      {notice ? <div className="px-5 pt-3">{notice}</div> : null}
    </>
  );
}
