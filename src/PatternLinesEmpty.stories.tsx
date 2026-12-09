import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { LinesEmpty } from "@/components/patterns/lines-empty";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Components — Lines empty. An invoice with no lines yet (PFM review 2, Jacques, 23 Nov): one component, never a notice
 * plus a separate box. Verbatim from PfmInvoiceWorkspace (&uploadv2=1): S19B08, S19RD03-04, S19UL08, S19ND02.
 */
const meta: Meta<typeof LinesEmpty> = {
  id: "design-system-lines-empty", title: "Components/Lines empty",
  component: LinesEmpty,
  parameters: { layout: "padded" },
  argTypes: {
    warning: { control: "boolean", description: "Lines are what stops her sending: the warning border and a very light warning wash, with the hint. Off: transparent, dashed outline." },
    hint: { control: "text", description: "One short line under the heading (warning only)" },
    addLabel: { control: "text", description: "The button's label (Add row)" },
  },
};
export default meta;
type Story = StoryObj<typeof LinesEmpty>;

const box: React.CSSProperties = { maxWidth: 480 };
const noop = () => {};

export const LinesEmptyPage: Story = {
  name: "Lines empty",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Lines empty"
        lead={<>An invoice with no lines yet, in its Line items. "No lines yet" with the warning glyph in front and Add row as a real button inside. A warning only when the missing lines are what stops sending.</>} />
      <Section title="States" sub="Every state the prototype shows.">
        <DocTable head={["State", "Example", "Where it comes from"]} rows={[
          ["Warning", <div style={box}><LinesEmpty warning hint="Add each line on your invoice to send." onAdd={noop} /></div>, "Her details are in; only lines stop Confirm and send · border-feedback-warning-solid/40 bg-feedback-warning-solid/[0.06] · S19B08, S19RD03-04, S19UL08, S19ND02"],
          ["Neutral", <div style={box}><LinesEmpty onAdd={noop} /></div>, "Not used on her own invoice (Jacques, 23 Nov: no lines there is always the warning) · transparent, border-dashed"],
          ["Read-only", <div style={box}><LinesEmpty /></div>, "No onAdd: no button"],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines
          dos={["Use it wherever an invoice's lines are empty, in place of the table.", "Warning only when lines are what stops the next step.", "Keep Add row a real button inside it."]}
          donts={["Don't add a Notice above it saying the same.", "Don't put the table header or zero totals around it.", "Don't hand-roll the box: import LinesEmpty from src/components/patterns."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>role="note"; the glyph is decorative (aria-hidden), the words carry the meaning; Add row is a button reachable by Tab.</p>
      </Section>
    </div>
  ),
};

export const Playground: Story = { args: { warning: true, hint: "Add each line on your invoice to send.", onAdd: noop } };
