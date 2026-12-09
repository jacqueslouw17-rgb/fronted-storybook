import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { StatusPill, StatusText, STATUS_TONES, STATUS_TONE, type StatusTone } from "@/components/patterns/status-pill";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Components — Status Pill. One pill for every status the screens show (src/components/patterns/status-pill.tsx, the
 * same file the prototype imports). It replaces six local PILL_TONE copies in the prototype that disagreed on "muted"
 * and "neutral", and fixes the blue "Being paid out" pill (bg-sky-500/12 drew no fill).
 */
const TONES: StatusTone[] = ["neutral", "surface", "warning", "info", "approved", "success", "danger"];
const MEANS: Record<StatusTone, string> = {
  neutral: "Nothing to do yet, or it stopped",
  surface: "The neutral meaning on a tinted card (state card, hero card)",
  warning: "Someone has to act",
  info: "It is moving",
  approved: "Agreed, not yet paid",
  success: "Done",
  danger: "It went wrong or came back",
};
const TOKENS: Record<StatusTone, string> = {
  neutral: "bg-muted · text-muted-foreground",
  surface: "bg-background/80 · text-muted-foreground",
  warning: "--ds-feedback-warning-solid at 15% · --ds-feedback-warning-fg",
  info: "--ds-feedback-info-solid at 10% · --ds-feedback-info-fg",
  approved: "--accent-green-fill at 40% · --accent-green-text",
  success: "--accent-green-fill at 60% · --accent-green-text",
  danger: "--destructive at 10% · --destructive",
};

const meta: Meta<typeof StatusPill> = {
  id: "design-system-status-pill", title: "Components/Status Pill",
  component: StatusPill,
  parameters: { layout: "padded" },
  argTypes: {
    children: { control: "select", options: Object.keys(STATUS_TONES), description: "The status, sentence case. Its tone comes from the status." },
    tone: { control: "select", options: [undefined, ...TONES], description: "Overrides the status's tone (e.g. Approved by Cadana is success)" },
    version: { control: "inline-radio", options: ["latest", "captured"], description: "latest (this page) or captured: the canvas screens before &ds=1" },
  },
};
export default meta;
type Story = StoryObj<typeof StatusPill>;

const cluster: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" };
const byTone = (t: StatusTone) => Object.entries(STATUS_TONES).filter(([, v]) => v === t).map(([k]) => k);

export const StatusPillPage: Story = {
  name: "Status Pill",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Status pill"
        lead={<>The soft tag that says a row's or a card's status: a light fill, no border, 11px medium, sentence case. The tone says what the status means, so the same status reads the same on every screen.</>} 
        hero={<div style={{ display: "grid", gap: 14, justifyItems: "center" }}><div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>{["Not sent", "For review", "Processing", "Approved", "Paid", "Returned"].map((x) => <StatusPill key={x}>{x}</StatusPill>)}</div><div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>{["For review", "Processing", "Paid", "Returned"].map((x) => <StatusText key={x}>{x}</StatusText>)}</div></div>} />
      <Section title="Every status" sub="Grouped by tone. A status not listed takes neutral.">
        <DocTable head={["Tone", "Statuses", "Means · tokens"]} rows={TONES.map((t): [React.ReactNode, React.ReactNode, React.ReactNode] => [
          t,
          <div style={cluster}>{byTone(t).map((s) => <StatusPill key={s}>{s}</StatusPill>)}</div>,
          <>{MEANS[t]} · <code>{TOKENS[t]}</code></>,
        ])} />
      </Section>
      <Section title="On a tinted card" sub="surface keeps a grey status readable on a state card's wash">
        <div className="rounded-xl border border-primary/20 bg-primary/[0.04] p-4" style={{ maxWidth: 420 }}>
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-foreground">Next payment</p>
            <StatusPill>Ready</StatusPill>
          </div>
        </div>
      </Section>
      <Section title="Latest and as captured" sub="The canvas captures keep the older design; &ds=1 shows this one">
        <DocTable head={["Status", "Latest · as captured", "What changed"]} rows={[
          ["Being paid out", <div style={cluster}><StatusPill>Being paid out</StatusPill><StatusPill version="captured">Being paid out</StatusPill></div>, "bg-sky-500/12 is not a Tailwind opacity step, so it drew no fill. Now the info feedback token"],
          ["For review", <div style={cluster}><StatusPill>For review</StatusPill><StatusPill version="captured">For review</StatusPill></div>, "amber-500 → the warning feedback token"],
          ["Paid", <div style={cluster}><StatusPill>Paid</StatusPill><StatusPill version="captured">Paid</StatusPill></div>, "unchanged"],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines
          dos={["Pass the status as the text; the tone follows from it.", "One pill per row or card, top right or after the amount.", "Use surface on a tinted card."]}
          donts={["Don't repeat the status in the heading and the pill.", "Don't pick a tone by colour; pick it by meaning.", "Don't add a border or an icon-only pill."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>The status is text, so colour never carries it alone. Foregrounds are the feedback fg tokens, picked for AA on their wash.</p>
      </Section>
    </div>
  ),
};

const one = (status: string): Story => ({ name: status, args: { children: status } });
export const NotSent = one("Not sent");
export const Late = one("Late");
export const ForReview = one("For review");
export const Returned = one("Returned");
export const Approved = one("Approved");
export const Processing = one("Processing");
export const BeingPaidOut = one("Being paid out");
export const Paid = one("Paid");
export const Cancelled = one("Cancelled");
export const Ready: Story = { name: "Ready (on a card)", args: { children: "Ready" }, render: (a) => <div className="rounded-xl border border-primary/20 bg-primary/[0.04] p-4"><StatusPill {...a} /></div> };
export const NotApproved = one("Not approved");
export const AllTones: Story = { name: "All tones", render: () => <div style={cluster}>{TONES.map((t) => <span key={t} className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_TONE[t]}`}>{t}</span>)}</div> };
/** Row status (PFM review, 23 Nov): on a list row the status is coloured text, no pill, right of the amount, then the
 *  chevron or the row's one button, as Payroll and Employees rows say it. */
const Row = ({ amount, status, cta }: { amount: string; status: string; cta?: string }) => (
  <div className="flex items-center gap-3 rounded-lg border border-border/30 bg-card px-3 py-2.5">
    <span className="min-w-0 flex-1 truncate text-xs font-semibold text-foreground">January invoice</span>
    <span className="text-sm font-medium tabular-nums text-foreground">{amount}</span>
    <StatusText>{status}</StatusText>
    {cta ? <button className="h-7 rounded-md bg-primary px-3 text-xs text-primary-foreground">{cta}</button> : <span className="text-muted-foreground">›</span>}
  </div>
);
export const RowStatusText: Story = { name: "Row status (text)", render: () => (
  <div className="w-[640px] max-w-full space-y-2">
    <Row amount="EUR 4,800.00" status="Not sent" cta="Upload invoice" />
    <Row amount="EUR 5,000.00" status="Ready to check" cta="Continue" />
    <Row amount="EUR 5,050.00" status="For review" />
    <Row amount="EUR 5,050.00" status="Ready" />
    <Row amount="EUR 5,050.00" status="Approved by Erik Lund" />
    <Row amount="EUR 5,050.00" status="Returned by Fronted" cta="Edit invoice" />
    <Row amount="EUR 5,050.00" status="Processing" />
    <Row amount="EUR 5,050.00" status="Paid · 31 Jan" />
  </div>
) };
