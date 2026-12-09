import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Sheet } from "@/components/ui/sheet";
import { InvoicePanelHeader, type InvoicePanelHeaderProps } from "@/components/patterns/invoice-panel-header";
import { Notice } from "@/components/patterns/notice";
import { DocTable, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Components — Invoice Panel Header: the drawer header with name, flag, subtitle and total, on every invoice panel
 * (12 prototype files), with the one notice slot under it. Verbatim from UxInvoicePanelHeader (Latest) and
 * ClassificationPanelHeader. Shown in a static Sheet root so SheetTitle has its dialog context; nothing portals.
 */
const meta: Meta<typeof InvoicePanelHeader> = {
  id: "design-system-invoice-panel-header", title: "Components/Invoice Panel Header",
  component: InvoicePanelHeader,
  parameters: { layout: "padded" },
  argTypes: {
    name: { description: "Contractor or employee name (truncates)" },
    subtitle: { description: "One line: role · invoice number · how it was sent" },
    totalLabel: { description: '"Total" on every panel in the Latest version' },
    note: { description: "The state, one line under the label" },
    labelCase: { control: "inline-radio", options: ["sentence", "upper"], description: "sentence (Latest) or upper: TOTAL OWED, as captured before &ux=1" },
  },
};
export default meta;
type Story = StoryObj<typeof InvoicePanelHeader>;

/** The drawer's top, as the panel draws it (sm:max-w-[520px]) */
function Panel(p: InvoicePanelHeaderProps) {
  return (
    <Sheet open>
      <div className="w-full max-w-[520px] overflow-hidden rounded-lg border border-border/40 bg-background pb-3">
        <InvoicePanelHeader {...p} />
      </div>
    </Sheet>
  );
}

const base = { name: "Lucas Ferreira", flag: "🇧🇷", subtitle: "Contractor · LF-2026-002", total: "USD 4,250" };
const approved = <span className="text-xs text-muted-foreground">Approved by Kari Nilsen</span>;

export const InvoicePanelHeaderPage: Story = {
  name: "Invoice Panel Header",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Invoice Panel Header"
        lead={<>The top of every invoice drawer: who, which invoice, and the total. One sentence-case label ("Total"); the state is the one line under it. Under the header sits the panel's one notice slot.</>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Props"]} wLast={240} rows={[
          ["Provisional", <Panel {...base} note="Provisional until approved" />, 'note="Provisional until approved"'],
          ["Approved", <Panel {...base} decision={approved} />, "decision = DecisionLabel"],
          ["Paid", <Panel {...base} note="Paid on 31 Jan" />, 'note="Paid on 31 Jan"'],
          ["Ad hoc invoice", <Panel {...base} subtitle="Contractor · LF-2026-003 · Ad hoc invoice, sent 20 Jan" />, "subtitle carries how it was sent"],
          ["Blocked (notice slot)", <Panel {...base} notice={<Notice>Classification Pending: approve until Legal clears Lucas.</Notice>} />, "notice = Notice (ClassificationPanelHeader)"],
          ["Long name", <Panel {...base} name="Maria Fernanda Albuquerque de Oliveira Santos" />, "name truncates; flag stays"],
        ]} />
      </Section>
      <Section title="Older version">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>shared/F63_InvoicePanelHeader (captured screens before &ux=1) is the same layout with an uppercase label: TOTAL, TOTAL OWED, TOTAL PAID, PROVISIONAL TOTAL. New panels use this one.</p>
      </Section>
    </div>
  ),
};

export const Provisional: Story = { args: { ...base, note: "Provisional until approved" }, render: (a) => <Panel {...a} /> };
export const Approved: Story = { args: { ...base, decision: approved }, render: (a) => <Panel {...a} /> };
export const Paid: Story = { args: { ...base, note: "Paid on 31 Jan" }, render: (a) => <Panel {...a} /> };
export const Blocked: Story = { args: { ...base, notice: <Notice>Classification Pending: approve until Legal clears Lucas.</Notice> }, render: (a) => <Panel {...a} /> };
export const AsCaptured: Story = { name: "As captured (upper label)", args: { ...base, totalLabel: "Provisional total", labelCase: "upper" }, render: (a) => <Panel {...a} /> };
