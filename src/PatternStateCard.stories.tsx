import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { StateCard } from "@/components/flows/state-card";
import { BalanceTiles } from "@/components/flows/balance-tiles";
import { Button } from "@/components/ui/button";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — State Card and Balance Tiles, from the client's Payouts (Cadana) screens. Verbatim from
 * cadana/CadanaPayouts StatusCard and cadana/CadanaPayoutsDash Tiles.
 */
const meta: Meta = {
  decorators: [withResponsive("State card", { phone: "The state card fills the width; its heading and tag stay on one line, the actions wrap under the line; balance tiles one per row.", tablet: "Balance tiles three per row from 640.", desktop: "The same; the card sits in its column at that column's width.", how: ["w-full · grid-cols-1", "sm:grid-cols-3", "column width"] })],
   id: "design-system-state-card", title: "Patterns/State card", parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

const frame: React.CSSProperties = { maxWidth: 640 };
const head = "PropFirmMatch's account at Cadana";

export const StateCardPage: Story = {
  name: "State card",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="State card"
        lead={<>A card that has a state. The colour is a light wash, the border, the heading and the tag top right; never a strong fill, so the primary button sits well on it. The heading names the thing, the tag says its status, never both.</>} />
      <Section title="States">
        <DocTable head={["Tone", "Example", "Used for"]} wLast={200} rows={[
          ["neutral", <div style={frame}><StateCard tone="neutral" heading={head} tag="Not set up" line="Nothing at Cadana yet. No batch can be paid through it."><Button size="sm">Start payout set-up</Button></StateCard></div>, "nothing started"],
          ["muted", <div style={frame}><StateCard tone="muted" heading={head} tag="In progress" line="PropFirmMatch has started the form. Its answers are saved as it goes."><div className="flex gap-2"><Button size="sm">Copy link</Button><Button size="sm" variant="outline">Get a new link</Button></div></StateCard></div>, "waiting on someone else"],
          ["amber", <div style={frame}><StateCard tone="amber" heading={head} tag="More information needed" line="Cadana asked for more. PropFirmMatch answers on the same form." /></div>, "needs an answer"],
          ["green", <div style={frame}><StateCard tone="green" heading={head} tag="Approved" line="Cadana approved PropFirmMatch. Payouts can run." /></div>, "done, approved"],
          ["red", <div style={frame}><StateCard tone="red" heading={head} tag="Rejected" line="Cadana didn't approve PropFirmMatch. No batch can be paid through Cadana." /></div>, "stopped"],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines
          dos={["Tag top right, in line with the heading.", "One line under the heading, then the actions; secondary beside the primary, outline."]}
          donts={["Don't fill the card with a strong colour.", "Don't repeat the status in the heading and the tag."]} />
      </Section>
    </div>
  ),
};

export const BalanceTilesStory: Story = {
  name: "Balance tiles",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="Balance tiles"
        lead={<>One tile per currency on the client's Payouts dashboard: the label and icon on top, the figure, one line under it. The Control room's tile.</>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={200} rows={[
          ["Funded, paying out", <BalanceTiles balances={[{ currency: "USD", available: 23520, out: 4900 }, { currency: "EUR", available: 7600, out: 1200 }, { currency: "GBP", available: 0, out: 0 }]} />, "figure text-foreground; line shows what's being paid out"],
          ["Empty", <BalanceTiles balances={[{ currency: "USD", available: 0, out: 0 }, { currency: "EUR", available: 0, out: 0 }, { currency: "GBP", available: 0, out: 0 }]} />, "'Nothing yet' in muted; 'None being paid out'"],
        ]} />
      </Section>
    </div>
  ),
};

export const Phone: Story = phoneOf(StateCardPage);
