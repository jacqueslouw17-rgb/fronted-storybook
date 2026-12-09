import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Segmented, YES_NO } from "@/components/patterns/segmented";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Components — Segmented toggle (30 Nov, matched to the prototype). src/components/patterns/segmented.tsx, the same file
 * the prototype's Yes / No uses (F2v23 YesNo: Add worker, the details forms). The older solid-fill copy from
 * demofronted.live is gone: the prototype is what's built.
 */
const meta: Meta<typeof Segmented> = {
  id: "design-system-segmented-toggle", title: "Components/Segmented toggle",
  component: Segmented,
  parameters: { layout: "padded" },
  tags: ["choice", "toggle", "radio"],
  argTypes: { onChange: { control: false }, options: { control: false } },
};
export default meta;
type Story = StoryObj<typeof Segmented>;

const ACCESS = [{ value: "view", label: "View" }, { value: "edit", label: "Edit" }, { value: "full", label: "Full" }];
function Live({ options = YES_NO, start, label = "Registered for VAT?", disabled }: { options?: typeof YES_NO; start?: string; label?: string; disabled?: boolean }) {
  const [v, setV] = React.useState(start);
  return <Segmented options={options} value={v} onChange={setV} label={label} disabled={disabled} />;
}

export const SegmentedTogglePage: Story = {
  name: "Segmented toggle",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Stable" title="Segmented toggle"
        lead="Pick one of two or three short options, side by side. The chosen one has a light primary tint and a thin ring; the others are muted text. A radio group underneath." 
        hero={<div style={{ display: "grid", gap: 14, justifyItems: "center" }}><Live start="yes" /><Live options={ACCESS} start="edit" label="Access" /></div>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} rows={[
          ["Nothing chosen", <Live />, "Both muted: the form asks, nothing is assumed"],
          ["Chosen", <Live start="yes" />, "bg-primary/10, ring-1 ring-inset ring-primary/40, text-foreground"],
          ["Three options", <Live options={ACCESS} start="edit" label="Access" />, "View / Edit / Full: the same track"],
          ["Disabled", <Live start="no" disabled />, "60% opacity, not focusable"],
        ]} />
      </Section>
      <Section title="In a form" sub="As on Add worker (S18A08): the question above, the toggle under it, a one-line note when it matters.">
        <div style={{ maxWidth: 420, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          <span className="text-sm font-medium text-foreground">Registered for VAT?</span>
          <Live />
          <span className="text-xs text-muted-foreground">Their invoices also state "Godkänd för F-skatt".</span>
        </div>
      </Section>
      <Section title="Responsive and adaptive" sub="It stays inline at every width: the options are short. Each option is 32px high and at least 56px wide; three options fit in 200px.">
        <div style={{ maxWidth: 390, border: "1px solid var(--ds-color-border)", borderRadius: 14, padding: 16 }}><Live options={ACCESS} start="view" label="Access" /></div>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["Two or three short options (Yes / No, View / Edit / Full)", "Start with nothing chosen when the answer matters", "Say the question above it; the label goes to screen readers too"]}
          donts={["Four or more options: use a select", "Switching what a page shows: use Pill tabs", "Turning a setting on or off right away: use a Switch"]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>A Radix radio group: Tab moves into it, the arrow keys move between options and choose, the focus ring is visible. The group is named by its label.</p>
      </Section>
    </div>
  ),
};

export const Phone: Story = { name: "Phone", parameters: { viewport: { defaultViewport: "mobile" } }, render: () => <div style={{ padding: 16 }}><Live /></div> };
export const Playground: Story = { args: { options: YES_NO, label: "Registered for VAT?", value: "yes", disabled: false }, render: (a) => { const [v, setV] = React.useState(a.value); return <Segmented {...a} value={v} onChange={setV} />; } };
