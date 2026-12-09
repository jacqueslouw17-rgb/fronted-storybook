import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { GroupHeader } from "@/components/patterns/group-header";
import { RowItem } from "@/components/patterns/row-item";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Group header (30 Nov). Source: src/components/patterns/group-header.tsx, the same file in the prototype.
 *  As the lock dialog heads its list ("Not in this batch 3"). */
const meta: Meta<typeof GroupHeader> = { id: "design-system-group-header", title: "Components/Group header", component: GroupHeader, tags: ["heading", "list"], parameters: { layout: "padded" }, argTypes: { action: { control: false } } };
export default meta;
type Story = StoryObj<typeof GroupHeader>;
const box: React.CSSProperties = { maxWidth: 640 };
const noop = () => {};

export const GroupHeaderPage: Story = {
  name: "Group header",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Group header"
        lead={<>The line above a group of rows: its name, how many, and at most one text action on the right. Never a box of its own.</>}
        meta="src/components/patterns/group-header.tsx" />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} rows={[
          ["Name and count", <div style={box}><GroupHeader title="Not in this batch" count={3} /></div>, "The lock dialog's list"],
          ["With a text action", <div style={box}><GroupHeader title="Ready to pay" count={12} action={{ label: "Select all", onClick: noop }} /></div>, "One action for the whole group"],
          ["Above its rows", <div style={{ ...box, display: "grid", gap: 6 }}><GroupHeader title="Returned" count={1} /><RowItem title="January invoice" meta="LF-2027-001" amount="USD 3,920.00" status={{ label: "Returned", tone: "danger" }} onOpen={noop} /></div>, "Sits right above the first row"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>One line at every width: the name truncates before the count or the action moves.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["Sentence case, the group's plain name.", "The count is what's in the group now."]}
          donts={["No uppercase or tracking.", "No second action; no box or background.", "Don't repeat a section title right above it."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Read before its rows. When the group is a list, give the list an aria-label with the same name.</p>
      </Section>
    </div>
  ),
};
export const Phone: Story = { name: "Group header · phone", parameters: { viewport: { defaultViewport: "mobile" } }, render: () => <div style={{ padding: 16 }}><GroupHeader title="Invoices waiting for the client's approval" count={12} action={{ label: "Select all" }} /></div> };
export const Playground: Story = { args: { title: "Not in this batch", count: 3 } };
