import * as React from "react";
import { StatusPill, type StatusTone } from "@/components/patterns/status-pill";

/**
 * State card — a card that has a state: the colour sits in a light wash, the border, the heading and the tag
 * (top right, in line with the heading), never a strong fill, so the brand's primary button sits well on it.
 * The heading names the thing; the tag says its status (never both). Verbatim from the prototype's
 * cadana/CadanaPayouts StatusCard (CARD_TONE / HEAD_TONE / PILL_TONE), the layout F1v63_PayoutsSettings and the
 * contractor's Next payment card use. Amber is the Fronted warning feedback token (Latest); the tag is the StatusPill.
 */
export type StateTone = "neutral" | "muted" | "amber" | "green" | "red";

const CARD_TONE: Record<StateTone, string> = {
  neutral: "border-border/40 bg-card/20",
  muted: "border-primary/20 bg-primary/[0.04]",
  amber: "border-feedback-warning-solid/35 bg-feedback-warning-solid/[0.035]",
  green: "border-accent-green-outline/60 bg-accent-green-fill/[0.12]",
  red: "border-destructive/30 bg-destructive/[0.03]",
};
const HEAD_TONE: Record<StateTone, string> = { neutral: "text-foreground", muted: "text-primary/80", amber: "text-feedback-warning-fg", green: "text-accent-green-text", red: "text-destructive" };
/* the tag is the shared StatusPill: the card's tone, by meaning (muted sits on the wash, so it takes the surface fill) */
const PILL_OF: Record<StateTone, StatusTone> = { neutral: "neutral", muted: "surface", amber: "warning", green: "success", red: "danger" };

export function StateCard({ tone, heading, tag, line, children }: { tone: StateTone; heading: string; tag: string; line?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className={`rounded-xl border p-4 sm:p-5 space-y-4 ${CARD_TONE[tone]}`}>
      <div className="space-y-0.5">
        <div className="flex items-start justify-between gap-3">
          <p className={`text-sm font-medium ${HEAD_TONE[tone]}`}>{heading}</p>
          <StatusPill tone={PILL_OF[tone]}>{tag}</StatusPill>
        </div>
        {line && <p className="text-xs text-muted-foreground">{line}</p>}
      </div>
      {children}
    </div>
  );
}
