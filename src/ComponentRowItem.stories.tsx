import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { RowItem } from "@/components/patterns/row-item";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import { Anatomy, DoDont } from "./_show";
import "./tokens.css";
import "./typography.css";

/** Components — Row item (30 Nov). One row of a list, as DPD07 draws it. Source: src/components/patterns/row-item.tsx,
 *  the same file in the prototype (PayDashboardTabs, F42v83_InvoiceList with &rowstatus=1). */
const meta: Meta<typeof RowItem> = {
  id: "design-system-row-item", title: "Components/Row item",
  component: RowItem,
  tags: ["list-item", "row", "status"],
  parameters: { layout: "padded" },
  argTypes: { onOpen: { control: false }, extra: { control: false }, note: { control: "text" } },
};
export default meta;
type Story = StoryObj<typeof RowItem>;
const box: React.CSSProperties = { maxWidth: 760 };
const noop = () => {};

const STATES: Array<[string, React.ReactNode, string]> = [
  ["To do, with its action", <RowItem title="February invoice" meta="Send by 22 Feb · Pay date 28 Feb" amount="EUR 4,800.00" status={{ label: "Not sent", tone: "neutral" }} action={{ label: "Upload invoice", onClick: noop }} />, "One button while it's the viewer's to act; the row itself doesn't open"],
  ["Opens", <RowItem title="January invoice" meta="LH-2027-001 · Sent 6 Jan" amount="EUR 5,050.00" status={{ label: "For review", tone: "warning" }} onOpen={noop} />, "No action: a chevron, and the whole row opens (Enter or Space too)"],
  ["In progress", <RowItem title="January invoice" meta="LH-2027-001 · Expected 3 Feb" amount="EUR 5,050.00" status={{ label: "Processing", tone: "info" }} onOpen={noop} />, "Info tone"],
  ["Decided", <RowItem title="January invoice" meta="LF-2027-001 · Sent 6 Jan" amount="USD 3,920.00" status={{ label: "Approved by PropFirmMatch", tone: "success" }} onOpen={noop} />, "Who decided, in the status; the row stays white"],
  ["Done", <RowItem title="December invoice" meta="LH-2026-012" amount="EUR 5,050.00" status={{ label: "Paid · 3 Jan", tone: "neutral" }} onOpen={noop} />, "Paid reads grey: nothing left to do"],
  ["Returned, with its reason", <RowItem title="January invoice" meta="LF-2026-001 · Sent 6 Jan" amount="USD 3,920.00" status={{ label: "Returned by PropFirmMatch", tone: "danger" }} action={{ label: "Edit invoice", onClick: noop }} note="Send it again soon to be paid this month." reason={{ who: "PropFirmMatch", text: "The trading data feed isn't in your contract. Take that line off and send it again." }} />, "DPD07: white row, red status text, the reason inside. Never a red row"],
  ["Payment failed", <RowItem title="January invoice" meta="LH-2027-001" amount="EUR 5,050.00" status={{ label: "Payment failed", tone: "danger" }} action={{ label: "Check bank details", onClick: noop }} reason={{ who: "Fronted", text: "The payment didn't go through. Check your bank details or email support@fronted.com." }} />, "CPK02 (Cadana): the same row as a returned invoice"],
  ["Late", <RowItem title="January invoice" meta="Missed 9 Jan · Pay date 15 Feb" amount="USD 3,800.00" status={{ label: "Late", tone: "danger" }} action={{ label: "Upload invoice", onClick: noop }} note="Questions about it? Write to PropFirmMatch at support@pfm.com" />, "DEV-34: a note line under the row"],
  ["Read-only", <RowItem title="Maria Santos" meta="MS-2027-001" amount="USD 4,200.00" status={{ label: "Waiting for Maria", tone: "neutral" }} />, "No action, no chevron: nothing to open"],
  ["Long title", <div style={{ maxWidth: 520 }}><RowItem title="January invoice with a very long title that has to truncate" meta="LH-2027-001 · Sent 6 Jan · Pay date 28 Feb" amount="EUR 5,050.00" status={{ label: "For review", tone: "warning" }} onOpen={noop} /></div>, "Title and meta truncate; amount, status and action never shrink"],
];

export const RowItemPage: Story = {
  name: "Row item",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Row item"
        lead={<>One row of a list: invoices, payouts, batches, requests. Title and meta on the left, then the amount, the status as coloured text, and one button while it's the viewer's to act (else a chevron and the whole row opens). A row never turns red or green; a problem says why in its reason notice, inside the row.</>}
        meta="src/components/patterns/row-item.tsx · Status text · Reason notice · Button"
        hero={<div style={{ width: "100%", maxWidth: 720, display: "grid", gap: 8 }}>{[0, 5, 4].map((i) => <React.Fragment key={i}>{STATES[i][1]}</React.Fragment>)}</div>} />
      <Section title="Anatomy">
        <Anatomy points={[[9, -1, "Title"], [27, -1, "Meta: number, dates"], [62, -1, "Amount"], [75, -1, "Status, as coloured text"], [91, -1, "One action, or a chevron"]]}>
          <RowItem title="February invoice" meta="Send by 22 Feb · Pay date 28 Feb" amount="EUR 4,800.00" status={{ label: "Not sent", tone: "neutral" }} action={{ label: "Upload invoice", onClick: noop }} />
        </Anatomy>
      </Section>
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={240} rows={STATES.map(([a, b, c]) => [a, <div style={box}>{b}</div>, c])} />
      </Section>
      <Section title="Do and don't">
        <DoDont pairs={[
          { do: <div style={box}><RowItem title="January invoice" meta="LF-2026-001" amount="USD 3,920.00" status={{ label: "Returned", tone: "danger" }} action={{ label: "Edit invoice", onClick: noop }} reason={{ who: "PropFirmMatch", text: "Take the data feed line off." }} /></div>, doText: "White row, red status, the reason inside",
            dont: <div style={box} className="rounded-lg border border-destructive/30 bg-destructive/[0.06] px-3 py-2.5 text-xs"><b>January invoice</b> · USD 3,920.00 · <span className="text-destructive">Returned</span></div>, dontText: "A red row" },
          { do: <div style={box}><RowItem title="January invoice" meta="LH-2027-001" amount="EUR 5,050.00" status={{ label: "For review", tone: "warning" }} onOpen={noop} /></div>, doText: "Status as text, the row opens",
            dont: <div style={box} className="flex items-center gap-2 rounded-lg border border-border/30 bg-card px-3 py-2.5 text-xs"><b>January invoice</b><span className="ml-auto">EUR 5,050.00</span><span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px]">For review</span><button className="rounded-md border px-2 py-1">View</button><button className="rounded-md border px-2 py-1">Download</button></div>, dontText: "A pill and two buttons" },
        ]} />
      </Section>
      <Section title="Usage" tight>
        <Guidelines
          dos={["One action at most, the one thing to do now.", "Say who decided in the status (Approved by PropFirmMatch).", "Put why something failed in the reason notice."]}
          donts={["Don't tint the row red or green.", "Don't use a status pill on a row; pills are for cards and panel headers.", "Don't add a second button; secondary things open from the row."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>A row with no action is a button: Tab, then Enter or Space opens it.</p>
      </Section>
    </div>
  ),
};

export const Phone: Story = {
  name: "Row item · phone",
  parameters: { viewport: { defaultViewport: "mobile" } },
  render: () => <div style={{ display: "grid", gap: 8, padding: 16 }}>{[STATES[0], STATES[5], STATES[1]].map(([k, el]) => <React.Fragment key={k}>{el}</React.Fragment>)}</div>,
};

export const Playground: Story = {
  args: { title: "January invoice", meta: "LH-2027-001 · Sent 6 Jan", amount: "EUR 5,050.00", status: { label: "For review", tone: "warning" }, onOpen: noop },
};
