import * as React from "react";
import { cn } from "@/lib/utils";
import { useLatest, type PatternVersion } from "./version";

/**
 * Status pill: the soft tag that says a row's or a card's status (Not sent, For review, Approved, Paid …). A light fill,
 * no border, 11px medium, sentence case. One pattern for the Pay Dashboard tabs, the invoice lists, the hero cards,
 * Cadana's state cards and its activity list (they had six local PILL_TONE copies that named the same look differently).
 *
 * Tones say what the status means, not its colour:
 *   neutral   nothing to do yet, or it stopped: Not sent, Not started, Cancelled, Requested
 *   surface   the same grey meaning on a tinted card (a state card or hero card wash): a near-white fill so it reads
 *   warning   someone has to act: For review, Waiting for funds, More information needed
 *   info      it is moving: Being paid out, Processing, Scheduled
 *   approved  agreed, not yet paid: Approved (a softer green, so Paid stands out)
 *   success   done: Paid, Arrived, Verified
 *   danger    it went wrong or came back: Late, Returned, Failed, Not approved
 * Latest: warning and info take the Fronted feedback tokens (a wash of --ds-feedback-*-solid, text in --ds-feedback-*-fg), so each brand
 * decides their colour; the info pill had `bg-sky-500/12`, not a Tailwind opacity step, so it drew no fill.
 */
export type StatusTone = "neutral" | "surface" | "warning" | "info" | "approved" | "success" | "danger";

const BASE = "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium";

export const STATUS_TONE: Record<StatusTone, string> = {
  neutral: "bg-muted text-muted-foreground",
  surface: "bg-background/80 text-muted-foreground",
  warning: "bg-feedback-warning-solid/15 text-feedback-warning-fg",
  info: "bg-feedback-info-solid/10 text-feedback-info-fg",
  approved: "bg-accent-green-fill/40 text-accent-green-text",
  success: "bg-accent-green-fill/60 text-accent-green-text",
  danger: "bg-destructive/10 text-destructive",
};

/** As captured on the canvas (before &ds=1): raw amber, and the blue pill with no fill */
const CAPTURED_TONE: Record<StatusTone, string> = {
  ...STATUS_TONE,
  warning: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  info: "bg-sky-500/12 text-sky-800 dark:text-sky-300",
};

/** Every status the screens show, and its tone. A status not listed takes `neutral`; pass `tone` to override. */
export const STATUS_TONES: Record<string, StatusTone> = {
  "Not sent": "neutral", "Not started": "neutral", "Not set up": "neutral", "Not paid yet": "neutral", "Draft": "neutral",
  "Sent": "neutral", "Requested": "neutral", "In progress": "neutral", "Cancelled": "neutral",
  "Ready": "surface",
  "For review": "warning", "Ready to check": "warning", "Waiting for funds": "warning", "Waiting for information": "warning", "Owner check pending": "warning",
  "More information needed": "warning", "Open": "warning",
  "Being paid out": "info", "Processing": "info", "Scheduled": "info",
  "Approved": "approved",
  "Paid": "success", "Arrived": "success", "Verified": "success",
  "Late": "danger", "Returned": "danger", "Failed": "danger", "Rejected": "danger", "Not approved": "danger",
};

/** The colour names the screens' data uses (muted, amber, green, red, neutral, blue) → the tone, on a row or a list. One
 *  map for every screen (30 Nov; was ten local copies). */
export const PILL_OF: Record<string, StatusTone> = { muted: "neutral", amber: "warning", green: "success", red: "danger", neutral: "approved", blue: "info" };
/** The same on a tinted state card (hero card, Next payment): a muted pill sits on the card's wash (surface) */
export const PILL_OF_CARD: Record<string, StatusTone> = { ...PILL_OF, muted: "surface" };
export const statusTone = (status: string): StatusTone => STATUS_TONES[status] || "neutral";

export interface StatusPillProps {
  /** The status, sentence case. Its tone comes from STATUS_TONES unless `tone` is given. */
  children: React.ReactNode;
  tone?: StatusTone;
  /** latest (Storybook) or captured (the canvas before &ds=1); the page's by default */
  version?: PatternVersion;
  /** As captured only: this screen's own fill and text where it differed from its tone (e.g. Processing as
   *  bg-primary/10 text-primary on Cadana's batch). Ignored in the Latest design. */
  was?: string;
  className?: string;
  testId?: string;
}

export function StatusPill({ children, tone, version, was, className, testId }: StatusPillProps) {
  const t = tone || (typeof children === "string" ? statusTone(children) : "neutral");
  const latest = useLatest(version);
  return <span data-testid={testId} data-ds="design-system-status-pill--status-pill-page" data-tone={t} className={cn(BASE, latest ? STATUS_TONE[t] : was || CAPTURED_TONE[t], className)}>{children}</span>;
}

/** The classes alone, for a pill drawn by something else (a Badge, a button) */
export const statusPillClass = (tone: StatusTone, version?: PatternVersion) => cn(BASE, (useLatest(version) ? STATUS_TONE : CAPTURED_TONE)[tone]);

/**
 * Status text: a row's status as Payroll and Employees rows say it, coloured text with no pill (text-xs, one line), right
 * of the amount and before the chevron or the row's one button. The same tones as the pill. Use it on every list row
 * (invoices, batches, payouts); the pill stays for cards and panel headers.
 */
export const STATUS_TEXT: Record<StatusTone, string> = {
  neutral: "text-muted-foreground",
  surface: "text-muted-foreground",
  warning: "text-amber-700 dark:text-amber-400",
  info: "text-feedback-info-fg",
  approved: "text-accent-green-text",
  success: "text-accent-green-text",
  danger: "text-destructive",
};

export function StatusText({ children, tone, className }: { children: React.ReactNode; tone?: StatusTone; className?: string }) {
  const word = typeof children === "string" ? children.replace(/ by .*$/, "").replace(/ · .*$/, "") : "";
  /* Ready reads green on a row, as the batches say it (the pill keeps it grey on a tinted card) */
  const t = tone || (word === "Ready" ? "success" : word ? statusTone(word) : "neutral");
  return <span data-ds="design-system-status-pill--row-status-text" data-tone={t} className={cn("shrink-0 whitespace-nowrap text-xs", STATUS_TEXT[t], className)}>{children}</span>;
}
