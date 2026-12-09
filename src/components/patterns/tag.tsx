import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Tag (30 Nov): a small neutral label beside a field label or a name: Optional, Direct, COR, a country. It describes, it
 * never carries a status (that is Status text on a row, Status pill on a card). As the invoice form's "Optional"
 * (F42v83_InvoiceWorkspace, PfmInvoiceWorkspace).
 * Adaptive: the same on every width; it never wraps inside itself (whitespace-nowrap) and moves to the next line with
 * the text it sits beside.
 */
export function Tag({ children, className, testId }: { children: React.ReactNode; className?: string; testId?: string }) {
  return (
    <span data-ds="design-system-tag--tag-page" data-testid={testId}
      className={cn("whitespace-nowrap rounded bg-muted/60 px-1.5 py-0.5 text-xs font-normal text-muted-foreground", className)}>
      {children}
    </span>
  );
}
