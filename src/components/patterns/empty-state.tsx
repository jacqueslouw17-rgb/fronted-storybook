import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Empty state (30 Nov): where a list or tab has nothing in it, one plain line in a dashed box, as the Pay Dashboard's
 * tabs draw it ("Nothing in progress", "Nothing to do. Your next invoice opens on 1 Feb."). It names the situation and,
 * when there is one, the next thing to do, as one text action under the line. No illustration, no second sentence.
 * Adaptive: the line wraps and stays centred; the box keeps its padding at every width.
 */
export function EmptyState({ children, action, className, testId }: {
  children: React.ReactNode;
  /** The one next step, shown as a text action under the line */
  action?: { label: string; onClick?: () => void };
  className?: string;
  testId?: string;
}) {
  return (
    <div data-ds="design-system-empty-state--empty-state-page" data-testid={testId}
      className={cn("rounded-lg border border-dashed border-border/50 px-4 py-6 text-center text-sm text-muted-foreground", className)}>
      <p>{children}</p>
      {action && <button type="button" onClick={action.onClick} className="mt-1.5 text-xs font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{action.label}</button>}
    </div>
  );
}
