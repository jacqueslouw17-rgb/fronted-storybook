import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLatest, type PatternVersion } from "./version";

/**
 * Notice: one short line that says what stops the next step, at the top of a drawer or page (under the name and total).
 * One implementation for the prototype's LeanSendNotice, CadanaPayoutsDash, CadanaBatch, CadanaBankFields,
 * ClassificationBlockNotice, Dev7PaidNotice, PxFailures and the invoice workspaces' top boxes.
 *   blocked  border-destructive/20 bg-destructive/5 + AlertTriangle text-destructive
 *   warning  it can go on, but check this. Latest: the Fronted warning feedback tokens; captured: amber-500
 *   muted    a fact to check, nothing stops (her fee on file differs)
 * With a `title`: a bold first line and the lines under it (an invoice that wasn't sent, a returned invoice), p-3.
 * With an `action`: one text action at the end (Send again), the row centred.
 * Static, no dismiss: the action it blocks stays visible and off.
 */
export type NoticeTone = "blocked" | "warning" | "muted";

const BOX: Record<NoticeTone, string> = {
  blocked: "gap-2.5 border-destructive/20 bg-destructive/5",
  warning: "gap-2 border-feedback-warning-solid/30 bg-feedback-warning-solid/5",
  muted: "gap-2.5 border-border/60 bg-muted/40",
};
const GLYPH: Record<NoticeTone, string> = { blocked: "text-destructive", warning: "text-feedback-warning-fg", muted: "text-muted-foreground" };
const TITLE: Record<NoticeTone, string> = { blocked: "text-destructive", warning: "text-feedback-warning-fg", muted: "text-foreground" };
/* as captured (before &ds=1) */
const CAPTURED_BOX: Record<NoticeTone, string> = { ...BOX, warning: "gap-2 border-amber-500/30 bg-amber-500/5" };
const CAPTURED_GLYPH: Record<NoticeTone, string> = { ...GLYPH, warning: "text-amber-600" };
const CAPTURED_TITLE: Record<NoticeTone, string> = { ...TITLE, warning: "text-amber-800" };

export interface NoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "role"> {
  tone?: NoticeTone;
  /** note (default) or alert, for something that just failed */
  role?: "note" | "alert";
  /** A bold first line; the children are then the lines under it (use NoticeLine) */
  title?: React.ReactNode;
  /** One text action at the end of the line */
  action?: React.ReactNode;
  /** md = 16px glyph (default), sm = 14px (the screens that drew it with Icon size="sm") */
  glyph?: "md" | "sm";
  /** center: a one-line notice with its icon and text on one line (centred), e.g. the invoice panel's send notice */
  align?: "start" | "center";
  version?: PatternVersion;
  testId?: string;
  children: React.ReactNode;
}

export function Notice({ tone = "blocked", role = "note", title, action, glyph = "md", align = "start", version, testId, className, children, ...rest }: NoticeProps) {
  const latest = useLatest(version);
  const centred = !!action || (align === "center" && !title);
  const glyphClass = cn(glyph === "sm" ? "h-3.5 w-3.5" : "h-4 w-4", (latest ? GLYPH : CAPTURED_GLYPH)[tone]);
  return (
    <div role={role} data-testid={testId} data-ds="design-system-notice--notice-page" data-tone={tone} {...rest}
      className={cn("flex rounded-lg border", centred ? "items-center" : "items-start", title ? "p-3" : "px-3 py-2", (latest ? BOX : CAPTURED_BOX)[tone], className)}>
      {/* 1 Dec (Jacques): the icon sits in a box one text line tall (text-xs/16px), centred on the first line, so icon and
          text line up whether the notice has one line or several; no nudging margins */}
      <span className="flex h-4 shrink-0 items-center" aria-hidden="true"><AlertTriangle className={glyphClass} /></span>
      {title ? (
        <div className="space-y-0.5">
          <p className={cn("text-xs leading-4 font-medium", (latest ? TITLE : CAPTURED_TITLE)[tone])}>{title}</p>
          {children}
        </div>
      ) : (
        <p className={cn("text-xs leading-4 text-foreground", action && "flex-1")}>{children}</p>
      )}
      {action}
    </div>
  );
}

/** A line under a Notice's title */
export const NoticeLine = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn("text-sm text-foreground/80", className)}>{children}</p>
);
