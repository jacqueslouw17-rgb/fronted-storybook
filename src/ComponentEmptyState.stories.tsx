import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from "@/components/patterns/empty-state";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Empty state (30 Nov). Source: src/components/patterns/empty-state.tsx, the same file in the prototype
 *  (PayDashboardTabs, F42v83_InvoiceList, FinDirectInvoiceList). */
const meta: Meta<typeof EmptyState> = { id: "design-system-empty-state", title: "Components/Empty state", component: EmptyState, tags: ["empty", "list"], parameters: { layout: "padded" }, argTypes: { action: { control: false } } };
export default meta;
type Story = StoryObj<typeof EmptyState>;
const box: React.CSSProperties = { maxWidth: 640 };

export const EmptyStatePage: Story = {
  name: "Empty state",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Empty state"
        lead={<>Where a list or a tab has nothing in it: one plain line in a dashed box. It names the situation and, when there is one, the next thing to do.</>}
        meta="src/components/patterns/empty-state.tsx" 
        hero={<div style={{ ...box, width: "100%" }}><EmptyState>Nothing to do. Your next invoice opens on 1 Feb.</EmptyState></div>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} rows={[
          ["Nothing yet, and when", <div style={box}><EmptyState>Nothing to do. Your next invoice opens on 1 Feb.</EmptyState></div>, "Say when something will come, if it's known"],
          ["Nothing in this tab", <div style={box}><EmptyState>Nothing in progress</EmptyState></div>, "The Pay Dashboard's In progress tab"],
          ["With its next step", <div style={box}><EmptyState action={{ label: "Add a contractor", onClick: () => {} }}>No contractors yet</EmptyState></div>, "One text action under the line, only when there is a next step"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>The line wraps and stays centred; the box keeps its padding at every width.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["One line, sentence case.", "Name the situation, then the next step if there is one."]}
          donts={["No illustration or second paragraph.", "Don't say \"No data\".", "Don't leave a list blank: show this instead."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Plain text inside the list's tab panel, read in place. The action is a real button with a focus ring.</p>
      </Section>
    </div>
  ),
};
export const Phone: Story = {
  name: "Empty state · phone",
  parameters: { viewport: { defaultViewport: "mobile" } },
  render: () => <div style={{ padding: 16 }}><EmptyState action={{ label: "Add a contractor" }}>Nothing to do. Your next invoice opens on 1 Feb.</EmptyState></div>,
};
export const Playground: Story = { args: { children: "Nothing in progress" } };
