import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Tag } from "@/components/patterns/tag";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Tag (30 Nov). Source: src/components/patterns/tag.tsx, the same file in the prototype (the invoice
 *  form's "Optional": F42v83_InvoiceWorkspace, PfmInvoiceWorkspace, DirectInvoiceWorkspace). */
const meta: Meta<typeof Tag> = { id: "design-system-tag", title: "Components/Tag", component: Tag, tags: ["label", "tag"], parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj<typeof Tag>;
const label: React.CSSProperties = { display: "flex", alignItems: "center", gap: 6 };

export const TagPage: Story = {
  name: "Tag",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Tag"
        lead={<>A small neutral label beside a field label or a name: Optional, Direct, COR, a country. It describes; it never carries a status (that's Status text on a row, Status pill on a card).</>}
        meta="src/components/patterns/tag.tsx" 
        hero={<div style={{ display: "grid", gap: 10, justifyItems: "center" }}><p className="text-sm text-foreground">Lena Hoffmann <Tag>Direct</Tag></p><p className="text-xs font-medium text-foreground/75">Attachment <Tag>Optional</Tag></p></div>} />
      <Section title="States" sub="One look. What changes is only where it sits.">
        <DocTable head={["Use", "Example", "Notes"]} rows={[
          ["Optional field", <p className="text-xs font-medium text-foreground/75" style={label}>Attachment <Tag>Optional</Tag></p>, "Mark the optional field, never the required one"],
          ["Kind of worker", <p className="text-sm text-foreground" style={label}>Lena Hoffmann <Tag>Direct</Tag></p>, "How they're contracted, beside the name"],
          ["Country", <p className="text-sm text-foreground" style={label}>Payroll <Tag>Philippines</Tag></p>, "A fact about the thing, not a state"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>The same at every width. A tag never breaks inside itself; with a long label beside it, it moves to the next line together with its last word.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["One word or two, sentence case.", "Beside the thing it describes."]}
          donts={["Don't use a tag for a status (Paid, Returned).", "Don't colour it; colour means a state.", "Not more than one tag on a name."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Plain text, read with the label it sits beside ("Attachment Optional"). Muted text on the muted fill passes AA for its size.</p>
      </Section>
    </div>
  ),
};
export const Phone: Story = {
  name: "Tag · phone",
  parameters: { viewport: { defaultViewport: "mobile" } },
  render: () => <div style={{ display: "grid", gap: 12, padding: 16 }}><p className="text-xs font-medium text-foreground/75" style={label}>Attachment <Tag>Optional</Tag></p><p className="text-sm text-foreground" style={{ ...label, flexWrap: "wrap" }}>Maria Fernanda Santos de la Cruz <Tag>Direct</Tag></p></div>,
};
export const Playground: Story = { args: { children: "Optional" } };
