import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FileText, Calendar, Download, ChevronRight, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StatusPill, PILL_OF_CARD } from "@/components/patterns/status-pill";
import { phoneOf, Versions, withResponsive } from "./_patternDocs";
import { DocTable, wrap, eyebrow, note, PageHeader } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Payout and invoice hero. Latest (30 Nov): the contractor's Next payment state card (F42v83_InvoiceHeroCard)
 * and the employee's tiles (F41v83_PayoutHeroCard). Under Versions, the v8.1 contractor card (verbatim from F4.1 Employee dashboard
 * F41v81_PayoutHeroCard and F4.2 Contractor dashboard F42v81_InvoiceHeroCard).
 * A two-tile hero card: a tinted "Last payout / Last invoice" tile (bg-primary/[0.06]
 * border-primary/20) with a download / view-details affordance, next to a plain
 * "Next payout / Next invoice" tile. Markup verbatim from source (primary text uses
 * text-emphasis per the system's a11y swap; bg-primary/* and border-primary/* fills kept).
 */
const meta: Meta = { id: "design-system-payout-invoice-hero", title: "Patterns/Payout & invoice hero", parameters: { layout: "padded" },
  decorators: [withResponsive("Payout and invoice hero", {
    phone: "The two cards stack, Next payment first; the amount text-2xl; the button fills the width.",
    tablet: "Still stacked below 768; from 768 the two cards sit side by side.",
    desktop: "Side by side, equal width; amount text-3xl; the button its own width.",
    how: ["grid-cols-1 · w-full", "md:grid-cols-2", "sm:text-3xl · sm:w-auto"],
  })] };
export default meta;
type Story = StoryObj;

/** Employee hero — verbatim from F41v81_PayoutHeroCard (currency PHP). */
function PayoutHeroCard({ currencyCode = "PHP" }: { currencyCode?: string }) {
  return (
    <div className="rounded-xl border border-border/40 bg-card/20 overflow-hidden">
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            role="button"
            tabIndex={0}
            className="group bg-primary/[0.06] hover:bg-primary/[0.1] rounded-xl p-4 sm:p-5 border border-primary/20 cursor-pointer transition-colors focus-visible:outline-none focus-visible:bg-primary/[0.1]"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 text-emphasis/80">
                <FileText className="h-4 w-4" />
                <span className="text-sm font-medium">Last payout</span>
              </div>
              <span className="flex items-center gap-1 text-sm text-emphasis/70 group-hover:text-emphasis transition-colors">
                Download
                <Download className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                15 Dec 2025
              </h2>
              <p className="text-sm text-muted-foreground">
                Amount: <span className="font-medium text-foreground">{currencyCode} 42,166.67</span> net
              </p>
            </div>
          </div>

          <div className="bg-background rounded-xl p-4 sm:p-5 border border-border/30">
            <div className="flex items-center gap-2 text-muted-foreground mb-3">
              <Calendar className="h-4 w-4" />
              <span className="text-sm font-medium">Next payout</span>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                15 Jan 2025
              </h2>
              <p className="text-sm text-muted-foreground">
                Please submit adjustments before Jan 10.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Contractor hero — verbatim from F42v81_InvoiceHeroCard (currency EUR). */
function InvoiceHeroCard({ currencyCode = "EUR" }: { currencyCode?: string }) {
  return (
    <div className="rounded-xl border border-border/40 bg-card/20 overflow-hidden">
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Last Invoice Tile - with light purple tint */}
          <div
            role="button"
            tabIndex={0}
            className="group bg-primary/[0.06] hover:bg-primary/[0.1] rounded-xl p-4 sm:p-5 border border-primary/20 cursor-pointer transition-colors focus-visible:outline-none focus-visible:bg-primary/[0.1]"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 text-emphasis/80">
                <FileText className="h-4 w-4" />
                <span className="text-sm font-medium">Last invoice</span>
              </div>
              <span className="flex items-center gap-1 text-sm text-emphasis/70 group-hover:text-emphasis transition-colors">
                View details
                <ChevronRight className="h-4 w-4" />
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                15 Dec 2025
              </h2>
              <p className="text-sm text-muted-foreground">
                Amount: <span className="font-medium text-foreground">{currencyCode} 5,250.00</span> net
              </p>
            </div>
          </div>

          {/* Next Invoice Tile */}
          <div className="bg-background rounded-xl p-4 sm:p-5 border border-border/30">
            <div className="flex items-center gap-2 text-muted-foreground mb-3">
              <Calendar className="h-4 w-4" />
              <span className="text-sm font-medium">Next invoice</span>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                15 Jan 2025
              </h2>
              <p className="text-sm text-muted-foreground">
                Please submit adjustments before Jan 10.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Latest contractor card (30 Nov): F42v83_InvoiceHeroCard, words from the invoice lifecycle (flow canvas logic) ---- */
type Tone = "muted" | "amber" | "green" | "red" | "neutral";
const CARD_TONE: Record<Tone, string> = {
  muted: "border-primary/20 bg-primary/[0.04]",
  amber: "border-amber-500/35 bg-amber-500/[0.035]",
  green: "border-accent-green-outline/60 bg-accent-green-fill/[0.12]",
  neutral: "border-border/50 bg-card/40",
  red: "border-destructive/30 bg-destructive/[0.03]",
};
const HEAD_TONE: Record<Tone, string> = { muted: "text-primary/80", amber: "text-amber-800 dark:text-amber-300", green: "text-accent-green-text", red: "text-destructive", neutral: "text-muted-foreground" };
type HeroState = { status: string; tone: Tone; cta: string; note: string; provisional?: boolean; noPayDate?: boolean };
/* invoice-lifecycle.json: {due} 27 Jan, {payout} Jan 31 */
const STATES: Record<string, HeroState> = {
  "Not sent": { status: "Not sent", tone: "muted", cta: "Upload invoice", note: "Send by 27 Jan", provisional: true },
  "For review": { status: "For review", tone: "amber", cta: "View invoice", note: "Your client or Fronted reviews it", provisional: true },
  Approved: { status: "Approved", tone: "neutral", cta: "View invoice", note: "Your invoice is approved" },
  Returned: { status: "Returned", tone: "red", cta: "Upload new invoice", note: "Fix it and send it again soon, to be paid this month.", provisional: true, noPayDate: true },
  Processing: { status: "Processing", tone: "green", cta: "View invoice", note: "Being paid. Missing something? Add it to next month's invoice" },
};
const ICON: Record<Tone, typeof Clock> = { muted: Clock, amber: Clock, green: CheckCircle2, red: XCircle, neutral: CheckCircle2 };

function NextPaymentCard({ state }: { state: HeroState }) {
  const I = ICON[state.tone];
  return (
    <div className={cn("flex flex-col rounded-xl border p-4 sm:p-5 transition-colors", CARD_TONE[state.tone])}>
      <div className={cn("mb-3 flex items-center gap-2", HEAD_TONE[state.tone])}>
        <Calendar className="h-4 w-4 shrink-0" />
        <span className="min-w-0 truncate text-sm font-medium">Next payment · January 2027</span>
        <StatusPill tone={PILL_OF_CARD[state.tone]} className="ml-auto"><I className="h-3 w-3" />{state.status}</StatusPill>
      </div>
      <div className="flex items-baseline gap-2">
        <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight tabular-nums">EUR 5,250.00</h2>
        {state.provisional && <span className="text-xs text-muted-foreground">Provisional</span>}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{state.noPayDate ? state.note : <>{state.note} · Paid on Jan 31</>}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4"><Button className="w-full sm:w-auto">{state.cta}</Button></div>
    </div>
  );
}

function LastPaymentCard({ none }: { none?: boolean }) {
  if (none) return (
    <div className="rounded-xl border border-border/30 bg-background p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2 text-muted-foreground"><FileText className="h-4 w-4" /><span className="text-sm font-medium">Last payment</span></div>
      <h2 className="text-lg font-medium text-foreground">No payments yet</h2>
      <p className="mt-1 text-sm text-muted-foreground">Your first payment is on Jan 31.</p>
    </div>
  );
  return (
    <div role="button" tabIndex={0} className="group rounded-xl border border-border/30 bg-background p-4 sm:p-5 cursor-pointer transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:bg-muted/30">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2 text-muted-foreground"><FileText className="h-4 w-4" /><span className="text-sm font-medium">Last payment</span></div>
        <ChevronRight className="h-4 w-4 text-muted-foreground/60 group-hover:text-foreground transition-colors" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">31 Dec 2026</h2>
      <p className="mt-1 text-sm text-muted-foreground">Amount: <span className="font-medium text-foreground">EUR 5,250.00</span></p>
    </div>
  );
}

function ContractorHero({ state, none }: { state: HeroState; none?: boolean }) {
  return (
    <div className="rounded-xl border border-border/40 bg-card/20 overflow-hidden">
      <div className="p-4 sm:p-6"><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><NextPaymentCard state={state} /><LastPaymentCard none={none} /></div></div>
    </div>
  );
}

export const PayoutInvoiceHero: Story = {
  name: "Payout and invoice hero",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Pattern" status="Stable" title="Payout and invoice hero"
        lead={<>The card that opens the worker's dashboard. For a contractor (Latest): <b>Next payment</b> leads, a state card in its invoice's state (a light wash, its border and heading in the state's colour, the status pill top right), the month's amount (Provisional until approved), when it's paid, and the one thing to do. <b>Last payment</b> beside it opens that payment's breakdown. For an employee: Last payout and Next payout.</>}
        meta="Latest: F42v83_InvoiceHeroCard (contractor-dashboard-v8-3) · F41v83_PayoutHeroCard (employee-dashboard-v8-3) · words from flow-canvas/logic/invoice-lifecycle.json" />

      {Object.entries(STATES).map(([k, st]) => (
        <React.Fragment key={k}>
          <h3 style={eyebrow}>Contractor · {k}</h3>
          <ContractorHero state={st} none={k === "Not sent"} />
        </React.Fragment>
      ))}
      <p style={{ ...note, marginTop: 10 }}>Shell rounded-xl border-border/40 bg-card/20 p-4 sm:p-6 · grid grid-cols-1 md:grid-cols-2 gap-4 · Next payment: CARD_TONE wash + HEAD_TONE heading + Status pill (card tones) · amount text-2xl sm:text-3xl · the button full width on a phone (w-full sm:w-auto) · Returned has no pay date, only the prompt to resend.</p>

      <h3 style={eyebrow}>Employee · Last payout and Next payout</h3>
      <PayoutHeroCard />

      <Versions sub="v8.1 contractor card (F42v81_InvoiceHeroCard): Last invoice tinted, Next invoice plain, no state. Older captured screens still show it.">
        <InvoiceHeroCard />
      </Versions>
    </div>
  ),
};

export const Phone: Story = phoneOf(PayoutInvoiceHero);
