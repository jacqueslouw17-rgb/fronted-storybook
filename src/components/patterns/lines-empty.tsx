import * as React from "react";
import { AlertTriangle, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Lines empty: an invoice with no lines yet (PFM review, Jacques, 23 Nov). One component, never a notice plus a box.
 *   warning   she can't send without lines: the warning feedback border and a very light warning wash, one short line.
 *   neutral   nothing stops on it yet (another notice says what's first): transparent, a dashed outline.
 * "No lines yet" with the warning glyph in front; "Add row" is a real button inside it.
 * One implementation in fronted-storybook and the prototype (byte-identical, npm run patterns:check).
 */
export interface LinesEmptyProps {
  /** She can't send until a line is added */
  warning?: boolean;
  /** One short line under the heading (warning only), e.g. "Add each line on your invoice to send." */
  hint?: React.ReactNode;
  /** Opens the add-row form; no button when omitted (read-only) */
  onAdd?: () => void;
  addLabel?: string;
  className?: string;
}

export function LinesEmpty({ warning = false, hint, onAdd, addLabel = "Add row", className }: LinesEmptyProps) {
  return (
    <div role="note" data-ds="design-system-lines-empty--lines-empty-page" data-tone={warning ? "warning" : "neutral"} data-lines-empty=""
      className={cn("flex flex-col items-center gap-3 rounded-lg border px-4 py-5 text-center",
        warning ? "border-feedback-warning-solid/40 bg-feedback-warning-solid/[0.06]" : "border-dashed border-border bg-transparent", className)}>
      <div className="space-y-0.5">
        <p className="flex items-center justify-center gap-1.5 text-sm font-medium text-foreground">
          <AlertTriangle className={cn("h-4 w-4 shrink-0", warning ? "text-feedback-warning-fg" : "text-muted-foreground")} aria-hidden="true" />
          No lines yet
        </p>
        {warning && hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {onAdd && (
        <button type="button" onClick={onAdd} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 gap-1.5 bg-background text-xs")}>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />{addLabel}
        </button>
      )}
    </div>
  );
}
