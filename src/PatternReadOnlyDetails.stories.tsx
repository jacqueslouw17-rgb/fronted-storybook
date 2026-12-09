import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DetailsList } from "@/components/patterns/details-list";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Components — Read-only details card. The card of label · value rows a worker checks, read only, in onboarding
 * (Payment information, Your details) and the details form. Verbatim from GroupCard + ReviewRow
 * (candidate-data-v2-3/F2v23_WorkingEngagementSection, F2v23_shared) as F3v23_PaymentOnFileSection uses them.
 */
/* The shared Details list (src/components/patterns/details-list.tsx), the same file in the prototype */
export const ReadOnlyCard = ({ title, rows }: { title?: string; rows: [string, string][] }) => <DetailsList title={title} rows={rows} />;

const meta: Meta<typeof ReadOnlyCard> = {
  id: "design-system-read-only-details-card", title: "Components/Read-only details card",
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
      <PageHeader category="Components" status="Beta" title="Read-only details card"
        lead={<>Label and value rows she checks, read only. Empty optional values are left out. One title only: a card alone under a section that already names it has no title of its own.</>} />
      <Section title="States" sub="Every state the prototype shows.">
        <DocTable head={["State", "Example", "Where it comes from"]} rows={[
          ["Alone under its section (Latest)", <div style={box}><ReadOnlyCard rows={BANK} /></div>, "F3v23_PaymentOnFileSection with &onetitle=1 (DCO02, CWI03, EWI02 --onetitle)"],
          ["One of several cards", <div style={box}><ReadOnlyCard title="Payment information" rows={BANK.slice(0, 3)} /></div>, "DirectDetailsOnFile / BusinessOnFileSection: Personal profile, Business and invoicing, Payment information"],
          ["Empty optional left out", <div style={box}><ReadOnlyCard rows={[["Bank name", "BDO Unibank"], ["IBAN", ""], ["SWIFT / BIC code", "BNORPHMM"]]} /></div>, "No IBAN in the Philippines: the row isn't shown"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive" sub="Toolbar → Viewport, or the phone story.">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>From 640px label left, value right on one line. Below 640px the label sits above its value, both left, so a long value (an IBAN, an address) gets the whole width.</p>
      </Section>
      <Guidelines
        dos={["Say a heading once: the section title, or the card title when a section holds several cards.", "Sentence case labels; values right-aligned.", "Who added the details: one line above the card."]}
        donts={["A card titled the same as the section it sits in.", "Empty rows or dashes for optional values."]} />
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>A description list (dl, dt, dd): each value is read with its label.</p>
      </Section>
    </div>
  ),
};

export const Phone: Story = { name: "Read-only details card · phone", parameters: { viewport: { defaultViewport: "mobile" } }, render: () => <div style={{ padding: 16 }}><ReadOnlyCard title="Payment information" rows={BANK} /></div> };
