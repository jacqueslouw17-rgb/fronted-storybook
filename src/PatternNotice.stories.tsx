import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Notice, NoticeLine } from "@/components/patterns/notice";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Components — Notice. The reddish one-line notice that says what stops the next step (25 prototype screens), and its
 * amber warning. Verbatim from LeanSendNotice / CadanaPayoutsDash Notice / ClassificationBlockNotice.
 */
const meta: Meta<typeof Notice> = {
  id: "design-system-notice", title: "Components/Notice",
  component: Notice,
  parameters: { layout: "padded" },
  argTypes: {
    tone: { control: "inline-radio", options: ["blocked", "warning", "muted"], description: "blocked: the next step is off until this is fixed. warning: it can go on, but check this. muted: a fact to check, nothing stops." },
    role: { control: "inline-radio", options: ["note", "alert"], description: "alert for something that just failed (it wasn't sent, it wasn't saved)" },
    title: { control: "text", description: "A bold first line; the children are then the lines under it" },
    glyph: { control: "inline-radio", options: ["md", "sm"], description: "16px (default) or 14px glyph" },
    align: { control: "inline-radio", options: ["start", "center"], description: "center: a one-line notice, icon and text centred on one line" },
    version: { control: "inline-radio", options: ["latest", "captured"], description: "latest (this page) or captured: the canvas screens before &ds=1" },
    children: { control: "text", description: "One short line: what stops it, and who clears it" },
  },
};
export default meta;
type Story = StoryObj<typeof Notice>;

const box: React.CSSProperties = { maxWidth: 640 };   /* 1 Dec (Jacques): wide enough that a one-sentence notice reads on one line */

export const NoticePage: Story = {
  name: "Notice",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Notice"
        lead={<>One short line at the top of a drawer or page, under the name and total, that says what stops the next step. The action it blocks stays visible and off, with nothing under the button. One notice slot per panel.</>} 
        hero={<div style={{ ...box, display: "grid", gap: 10, width: "100%" }}><Notice tone="warning">Lucas Ferreira's classification check is Pending. You can't approve until Legal clears them.</Notice><Notice align="center">Add each line on your invoice to send.</Notice></div>} />
      <Section title="States" sub="Every state the prototype shows. No dismiss, no link, no action inside.">
        <DocTable head={["State", "Example", "Where it comes from"]} rows={[
          ["Blocked", <div style={box}><Notice>Classification Pending: approve until Legal clears Lucas.</Notice></div>, "border-destructive/20 bg-destructive/5 · AlertTriangle text-destructive · ClassificationBlockNotice top"],
          ["Blocked, send", <div style={box}><Notice>Add the bank details on file before you send this invoice.</Notice></div>, "LeanSendNotice: what stops Confirm and send"],
          ["Blocked, account", <div style={box}><Notice>Verification in progress. Your balance shows once Cadana approves your company.</Notice></div>, "CadanaPayoutsDash: payouts not ready"],
          ["Blocked, rejected", <div style={box}><Notice>Cadana didn't approve your company. No batch can be paid through Cadana.</Notice></div>, "CadanaPayoutsDash: rejected"],
          ["One line, centred", <div style={box}><Notice align="center">Add each line on your invoice to send.</Notice></div>, "align=\"center\": icon and text on one line (items-center, no mt-0.5) · the invoice panel's send notice (&uploadv2=1)"],
          ["Long text (wraps)", <div style={{ maxWidth: 320 }}><Notice>Owner check pending. An owner with 25% or more verifies their identity with Cadana's partner before any payout.</Notice></div>, "Icon stays top-aligned (mt-0.5); text wraps under itself"],
          ["Warning", <div style={box}><Notice tone="warning">Lucas Ferreira's classification check is Pending. You can't approve until Legal clears them.</Notice></div>, "The warning feedback token (--ds-feedback-warning-solid at 30% / 5%, glyph --ds-feedback-warning-fg) · earlier ClassificationBlockNotice; captured: amber-500"],
          ["Warning, as captured", <div style={box}><Notice tone="warning" version="captured">Lucas Ferreira's classification check is Pending. You can't approve until Legal clears them.</Notice></div>, "border-amber-500/30 bg-amber-500/5 · text-amber-600, the canvas before &ds=1"],
          ["Muted", <div style={box}><Notice tone="muted" title="Your fee on file is USD 4,250.00"><NoticeLine>This invoice says USD 4,500.00. You can still send it, or correct it first.</NoticeLine></Notice></div>, "border-border/60 bg-muted/40 · the invoice workspace's fee-on-file box"],
          ["With a title", <div style={box}><Notice role="alert" title="Your invoice wasn't sent"><NoticeLine>Nothing's lost. Check your connection, then try again.</NoticeLine></Notice></div>, "p-3 · the invoice workspaces' sent-failed and returned boxes"],
          ["With an action", <div style={box}><Notice glyph="sm" action={<button type="button" className="text-xs font-medium text-primary hover:underline">Send again</button>}>The paid email to PropFirmMatch's Client Admins wasn't sent.</Notice></div>, "items-center, text fills · PxFailures"],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines
          dos={["One line, in plain words: what stops it and who clears it.", "Put it in the panel's one notice slot, under the header, before the lines.", "Keep the blocked button visible and off."]}
          donts={["Don't stack two notices; say the first thing that stops it.", "Don't hand-roll the box: import Notice from src/components/patterns.", "Don't repeat the notice under the button.", "Don't use red for information; red means the next step is off."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>role="note"; the icon is decorative (aria-hidden), so the text carries the meaning, never the colour alone. Text is text-foreground on a 5% wash, AA in both brands.</p>
      </Section>
    </div>
  ),
};

export const Blocked: Story = { args: { tone: "blocked", children: "Classification Pending: approve until Legal clears Lucas." }, render: (a) => <div style={box}><Notice {...a} /></div> };
export const Warning: Story = { args: { tone: "warning", children: "Lucas Ferreira's classification check is Pending. You can't approve until Legal clears them." }, render: (a) => <div style={box}><Notice {...a} /></div> };
export const LongText: Story = { name: "Long text", args: { tone: "blocked", children: "Owner check pending. An owner with 25% or more verifies their identity with Cadana's partner before any payout." }, render: (a) => <div style={{ maxWidth: 320 }}><Notice {...a} /></div> };
export const Muted: Story = { args: { tone: "muted", title: "Your fee on file is USD 4,250.00", children: <NoticeLine>This invoice says USD 4,500.00. You can still send it, or correct it first.</NoticeLine> }, render: (a) => <div style={box}><Notice {...a} /></div> };
export const WithTitle: Story = { name: "With a title", args: { tone: "blocked", role: "alert", title: "Your invoice wasn't sent", children: <NoticeLine>Nothing's lost. Check your connection, then try again.</NoticeLine> }, render: (a) => <div style={box}><Notice {...a} /></div> };
export const WithAction: Story = { name: "With an action", args: { tone: "blocked", glyph: "sm", children: "The paid email to PropFirmMatch's Client Admins wasn't sent." }, render: (a) => <div style={box}><Notice {...a} action={<button type="button" className="text-xs font-medium text-primary hover:underline">Send again</button>} /></div> };
