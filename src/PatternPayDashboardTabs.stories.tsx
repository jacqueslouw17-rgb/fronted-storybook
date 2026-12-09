import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PayDashboardTabs, ReasonNote, StatusPill, statusFilterTab, type PayTabRow } from "@/components/flows/pay-dashboard-tabs";
import { DocTable, PageHeader, Section, cluster, wrap } from "./_docTable";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Payout Invoice Tabs (the Pay Dashboard tabs): To do | In progress | Done with the same rows on the
 * contractor's, the employee's and Cadana's contractor dashboards. Verbatim from pay-dashboard/PayDashboardTabs.
 * The title and export match the prototype's data-ds="design-system-payout-invoice-tabs--payout-invoice-tabs".
 */
const meta: Meta = {
  decorators: [withResponsive("Payout invoice tabs", { phone: "Underline tabs scroll in one line; each Row item stacks: title and meta, amount and status, then the button full width.", tablet: "Rows on one line from 640; the button 104px.", desktop: "The same list in the dashboard column.", how: ["overflow-x-auto · flex-wrap · h-9 w-full", "sm:flex-nowrap · sm:min-w-[104px]", "p-5"] })],
   id: "design-system-payout-invoice-tabs", title: "Patterns/Payout invoice tabs", parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

const noop = () => {};
const EMPTY = { todo: "Nothing to do. Your next invoice opens on 1 Feb.", processing: "Nothing in progress", paid: "No paid invoices yet" };
const TODO: PayTabRow[] = [
  { key: "t1", title: "February invoice", meta: "LF-2026-003 · opens 1 Feb · paid 28 Feb", amount: "USD 4,250.00", tag: { label: "Not sent" }, cta: "Review and send", onClick: noop },
  { key: "t2", title: "January invoice", meta: "LF-2026-002 · sent 20 Jan", amount: "USD 4,250.00", tag: { label: "Returned" }, cta: "Fix and resend", onClick: noop, reason: { who: "Kari Nilsen", text: "The hours on line 2 don't match the timesheet." } },
];
const PROCESSING: PayTabRow[] = [
  { key: "p1", title: "Ad hoc invoice", meta: "LF-2026-004 · sent 22 Jan", amount: "USD 600.00", tag: { label: "For review" }, onClick: noop },
  { key: "p2", title: "December invoice", meta: "LF-2025-012 · approved 5 Jan", amount: "USD 4,250.00", tag: { label: "Being paid out" }, onClick: noop, note: "Usually arrives in 1 to 2 working days" },
];
const DONE: PayTabRow[] = [
  { key: "d1", title: "November invoice", meta: "LF-2025-011 · paid 30 Nov", amount: "USD 4,250.00", tag: { label: "Paid" }, onClick: noop },
];

const frame: React.CSSProperties = { maxWidth: 760 };

export const PayoutInvoiceTabs: Story = {
  name: "Payout invoice tabs",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="Pay Dashboard tabs"
        lead={<>To do | In progress | Done, each with its count (Components/Tabs, underline). One Row item per invoice or payslip: title · meta, amount, the status as coloured text, and one button while it's theirs to act (else a chevron). A returned or failed row stays white; who returned it and why sits inside it as a Reason notice.</>}
        hero={<div style={{ ...frame, width: "100%" }}><PayDashboardTabs todo={TODO} processing={PROCESSING} done={DONE} empty={EMPTY} /></div>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={220} rows={[
          ["To do (act)", <div style={frame}><PayDashboardTabs todo={TODO.slice(0, 1)} processing={[]} done={[]} empty={EMPTY} /></div>, "cta: one primary button, min-w-[104px]"],
          ["Returned", <div style={frame}><PayDashboardTabs todo={TODO.slice(1)} processing={[]} done={[]} empty={EMPTY} /></div>, "white row, red status text + Reason notice (never a red row)"],
          ["In progress", <div style={frame}><PayDashboardTabs todo={[]} processing={PROCESSING} done={[]} empty={EMPTY} /></div>, "no button: the row opens (chevron); note line under it"],
          ["Done", <div style={frame}><PayDashboardTabs todo={[]} processing={[]} done={DONE} empty={EMPTY} initial="paid" /></div>, "initial='paid' opens the moment shown"],
          ["Empty", <div style={frame}><PayDashboardTabs todo={[]} processing={[]} done={[]} empty={EMPTY} initial="todo" /></div>, "dashed box with one line per tab"],
        ]} />
      </Section>
      <Section title="Parts">
        <DocTable head={["Part", "Example", "Classes"]} wLast={300} rows={[
          ["Status filter tab", <div style={cluster}><button className={statusFilterTab(true)}>To do 2</button><button className={statusFilterTab(false)}>In progress 2</button></div>, "border-b-2 pb-0.5 text-xs · active border-primary/80 text-primary/90 (F63_STATUS_FILTER)"],
          ["Status pill", <div style={cluster}>{["Not sent", "For review", "Being paid out", "Approved", "Paid", "Returned"].map((t) => <StatusPill key={t}>{t}</StatusPill>)}</div>, "Status pill (tables, cards); rows show the status as text"],
          ["Reason note", <ReasonNote who="Kari Nilsen" text="The hours on line 2 don't match the timesheet." />, "border-l-2 border-destructive/60 bg-destructive/[0.04] (F63_ReasonNote)"],
        ]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Tabs are a tablist; a row with no button opens with Enter or Space.</p>
      </Section>
    </div>
  ),
};

export const Phone: Story = phoneOf(PayoutInvoiceTabs);
