import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PayDashboardTabs, ReasonNote, StatusPill, statusFilterTab, type PayTabRow } from "@/components/flows/pay-dashboard-tabs";
import { DocTable, PageHeader, Section, cluster, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Payout Invoice Tabs (the Pay Dashboard tabs): To do | In progress | Done with the same rows on the
 * contractor's, the employee's and Cadana's contractor dashboards. Verbatim from pay-dashboard/PayDashboardTabs.
 * The title and export match the prototype's data-ds="patterns-payout-invoice-tabs--payout-invoice-tabs".
 */
const meta: Meta = { title: "Patterns/Payout Invoice Tabs", parameters: { layout: "padded" } };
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
  name: "Payout Invoice Tabs",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="Pay Dashboard tabs"
        lead={<>To do | In progress | Done, each with its count. One row per invoice or payslip: title · meta, amount, status tag, and one button while it's theirs to act (else a chevron). A returned row carries who returned it and why.</>} />
      <Section title="Live" sub="Click the tabs. Opens on the first tab with rows unless the screen sets one.">
        <div style={frame}><PayDashboardTabs todo={TODO} processing={PROCESSING} done={DONE} empty={EMPTY} /></div>
      </Section>
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={220} rows={[
          ["To do (act)", <div style={frame}><PayDashboardTabs todo={TODO.slice(0, 1)} processing={[]} done={[]} empty={EMPTY} /></div>, "cta: one primary button, min-w-[104px]"],
          ["Returned", <div style={frame}><PayDashboardTabs todo={TODO.slice(1)} processing={[]} done={[]} empty={EMPTY} /></div>, "red tag: row border-destructive/20 + ReasonNote"],
          ["In progress", <div style={frame}><PayDashboardTabs todo={[]} processing={PROCESSING} done={[]} empty={EMPTY} /></div>, "no button: the row opens (chevron); note line under it"],
          ["Done", <div style={frame}><PayDashboardTabs todo={[]} processing={[]} done={DONE} empty={EMPTY} initial="paid" /></div>, "initial='paid' opens the moment shown"],
          ["Empty", <div style={frame}><PayDashboardTabs todo={[]} processing={[]} done={[]} empty={EMPTY} initial="todo" /></div>, "dashed box with one line per tab"],
        ]} />
      </Section>
      <Section title="Parts">
        <DocTable head={["Part", "Example", "Classes"]} wLast={300} rows={[
          ["Status filter tab", <div style={cluster}><button className={statusFilterTab(true)}>To do 2</button><button className={statusFilterTab(false)}>In progress 2</button></div>, "border-b-2 pb-0.5 text-xs · active border-primary/80 text-primary/90 (F63_STATUS_FILTER)"],
          ["Status pill", <div style={cluster}>{["Not sent", "For review", "Being paid out", "Approved", "Paid", "Returned"].map((t) => <StatusPill key={t}>{t}</StatusPill>)}</div>, "The shared Patterns/Status Pill: the tone comes from the status"],
          ["Reason note", <ReasonNote who="Kari Nilsen" text="The hours on line 2 don't match the timesheet." />, "border-l-2 border-destructive/60 bg-destructive/[0.04] (F63_ReasonNote)"],
        ]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>role="tablist" / "tab" with aria-selected and a "tabpanel". A row without a button is role="button", reachable with Tab and opened with Enter or Space; focus ring visible. Known gap: the tabs have no arrow-key movement (the prototype doesn't either).</p>
      </Section>
    </div>
  ),
};
