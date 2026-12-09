import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { TextAction } from "@/components/patterns/text-action";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Text action (30 Nov). Source: src/components/patterns/text-action.tsx, the same file in the prototype
 *  (F42v83_InvoiceList: "Email Fronted support", the client's support email). */
const meta: Meta<typeof TextAction> = { id: "design-system-text-action", title: "Components/Text action", component: TextAction, tags: ["link", "action"], parameters: { layout: "padded" }, argTypes: { onClick: { control: false } } };
export default meta;
type Story = StoryObj<typeof TextAction>;
const line = "text-xs text-muted-foreground";

export const TextActionPage: Story = {
  name: "Text action",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Text action"
        lead={<>The one inline action that reads as words, in a sentence or a note line. One style: medium weight, the primary colour, underline on hover. A button-shaped action is a Button.</>}
        meta="src/components/patterns/text-action.tsx" />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} rows={[
          ["In a note line (link)", <p className={line}>Need it sooner? <TextAction href="mailto:support@fronted.com">Email Fronted support</TextAction></p>, "href: a mail or document link; DPD07's late line"],
          ["An address", <p className={line}>Questions about it? Write to PropFirmMatch at <TextAction href="mailto:support@pfm.com">support@pfm.com</TextAction></p>, "DEV-34: the client's support email"],
          ["Does something (button)", <p className={line}>No bank account linked for direct debit · <TextAction onClick={() => {}}>Link bank account</TextAction></p>, "No href: a button; keyboard and screen readers know it as one"],
          ["Hover and focus", <p className={line}>Hover it, or Tab to it: <TextAction onClick={() => {}}>View invoice</TextAction></p>, "Underline on hover; a focus ring on Tab"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Below 640px its tap area grows to about 32px high (padding with a negative margin, so the line doesn't move). From 640px it is exactly the text.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["A verb and its object: Email Fronted support, View invoice.", "One per line."]}
          donts={["Don't put a text action beside a primary button as its equal; secondary actions are outline buttons.", "Don't underline it at rest.", "Not for the main thing to do on a screen."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>A link when it goes somewhere (href), a button when it does something. Visible focus ring. The words say where it goes, never "click here".</p>
      </Section>
    </div>
  ),
};
export const Phone: Story = {
  name: "Text action · phone",
  parameters: { viewport: { defaultViewport: "mobile" } },
  render: () => <div style={{ padding: 16 }}><p className={line}>Need it sooner? <TextAction href="mailto:support@fronted.com">Email Fronted support</TextAction></p></div>,
};
export const Playground: Story = { args: { children: "Email Fronted support", href: "mailto:support@fronted.com" } };
