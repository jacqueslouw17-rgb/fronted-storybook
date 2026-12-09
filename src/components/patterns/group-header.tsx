import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Group header (30 Nov): the line above a group of rows: its name, how many, and at most one text action on the right
 * ("Not in this batch 3", as the lock dialog heads its list). Sentence case, never a box of its own.
 * Adaptive: one line at every width; the name truncates before the count or the action moves.
 */
export function GroupHeader({ title, count, action, className, testId }: {
  title: string;
  count?: number;
  action?: { label: string; onClick?: () => void };
  className?: string;
  testId?: string;
}) {
  return (
    <div data-ds="design-system-group-header--group-header-page" data-testid={testId} className={cn("flex items-center justify-between gap-3 px-1 py-1.5 text-xs", className)}>
      <span className="flex min-w-0 items-baseline gap-2">
        <span className="truncate font-medium text-foreground">{title}</span>
        {count != null && <span className="shrink-0 tabular-nums text-muted-foreground">{count}</span>}
      </span>
      {action && <button type="button" onClick={action.onClick} className="shrink-0 font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{action.label}</button>}
    </div>
  );
}
