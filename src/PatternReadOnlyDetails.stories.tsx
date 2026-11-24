import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Read-only details card. The card of label · value rows a worker checks, read only, in onboarding
 * (Payment information, Your details) and the details form. Verbatim from GroupCard + ReviewRow
 * (candidate-data-v2-3/F2v23_WorkingEngagementSection, F2v23_shared) as F3v23_PaymentOnFileSection uses them.
 */
const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between gap-4 py-1.5">
    <span className="text-xs font-medium text-foreground/75">{label}</span>
    <span className="text-xs text-foreground text-right">{value}</span>
  </div>
);

export const ReadOnlyCard = ({ title, rows }: { title?: string; rows: [string, string][] }) => (
  <div className="rounded-xl border border-border/30 bg-card/20 px-4 py-3">
    {title ? (
      <div className="mb-1.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/60">{title}</p>
      </div>
    ) : null}
    <div className="divide-y divide-border/20">
      {rows.filter(([, v]) => v.trim()).map(([l, v]) => <Row key={l} label={l} value={v} />)}
    </div>
  </div>
);

const meta: Meta<typeof ReadOnlyCard> = {
  title: "Patterns/Read-only details card",
  component: ReadOnlyCard,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof ReadOnlyCard>;

const BANK: [string, string][] = [
  ["Bank name", "BNP Paribas"], ["Branch name", "Paris Opéra"], ["Bank account holder", "Lucas Moreau EI"],
  ["Bank address", "16 Boulevard des Italiens, 75009 Paris, France"], ["IBAN", "FR76 3000 4008 2800 0123 4567 890"], ["SWIFT / BIC code", "BNPAFRPP"],
];
const box: React.CSSProperties = { maxWidth: 520 };

export const ReadOnlyDetailsPage: Story = {
  name: "Read-only details card",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="Read-only details card"
        lead={<>Label and value rows she checks, read only. Empty optional values are left out. One title only: a card alone under a section that already names it has no title of its own.</>} />
      <Section title="States" sub="Every state the prototype shows.">
        <DocTable head={["State", "Example", "Where it comes from"]} rows={[
          ["Alone under its section (Latest)", <div style={box}><ReadOnlyCard rows={BANK} /></div>, "F3v23_PaymentOnFileSection with &onetitle=1 (DCO02, CWI03, EWI02 --onetitle)"],
          ["One of several cards", <div style={box}><ReadOnlyCard title="Payment information" rows={BANK.slice(0, 3)} /></div>, "DirectDetailsOnFile / BusinessOnFileSection: Personal profile, Business and invoicing, Payment information"],
          ["Empty optional left out", <div style={box}><ReadOnlyCard rows={[["Bank name", "BDO Unibank"], ["IBAN", ""], ["SWIFT / BIC code", "BNORPHMM"]]} /></div>, "No IBAN in the Philippines: the row isn't shown"],
        ]} />
      </Section>
      <Guidelines
        dos={["Say a heading once: the section title, or the card title when a section holds several cards.", "Sentence case labels; values right-aligned.", "Who added the details: one line above the card."]}
        donts={["A card titled the same as the section it sits in.", "Empty rows or dashes for optional values."]} />
    </div>
  ),
};
