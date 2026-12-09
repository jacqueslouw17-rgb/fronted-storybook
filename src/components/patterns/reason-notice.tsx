import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Reason notice (30 Nov): who returned something, or what went wrong, and why, inside the row or panel it belongs to.
 * A reddish wash with a red edge on the left; the who in medium weight. The same note on the worker's dashboard and on
 * the client's and Fronted's lists, so everyone reads the same reason. (Was F63_ReasonNote.)
 */
export function ReasonNotice({ who, text, className }: { who: string; text: React.ReactNode; className?: string }) {
  return (
    <p data-ds="design-system-reason-notice--reason-notice-page" className={cn("rounded-md border-l-2 border-destructive/60 bg-destructive/[0.04] px-3 py-2 text-xs text-foreground", className)}>
      <span className="font-medium">{who}:</span> {text}
    </p>
  );
}
