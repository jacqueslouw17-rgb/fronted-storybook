import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ReasonNotice } from "@/components/patterns/reason-notice";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Reason notice (30 Nov). Was F63_ReasonNote; the same file in the prototype. */
const meta: Meta<typeof ReasonNotice> = { id: "design-system-reason-notice", title: "Components/Reason notice", component: ReasonNotice, tags: ["notice", "status"], parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj<typeof ReasonNotice>;

export const ReasonNoticePage: Story = {
  name: "Reason notice",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Reason notice"
        lead="Who returned something, or what went wrong, and why, inside the row or panel it belongs to. The same words for everyone: the worker, the client and Fronted read the same reason."
        meta="src/components/patterns/reason-notice.tsx · used by Row item" 
        hero={<div style={{ maxWidth: 560, display: "grid", gap: 10, width: "100%" }}><ReasonNotice who="PropFirmMatch" text="The trading data feed isn't in your contract. Take that line off and send it again." /><ReasonNotice who="Your bank" text="Returned the payment of 3 Feb. Check your bank details or email support@fronted.com." /></div>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={240} rows={[
          ["Returned", <div style={{ maxWidth: 560 }}><ReasonNotice who="PropFirmMatch" text="The trading data feed isn't in your contract. Take that line off and send it again." /></div>, "Who returned it, in medium weight"],
          ["Payment failed", <div style={{ maxWidth: 560 }}><ReasonNotice who="Payment failed" text="It didn't go through. Check your bank details or email support@fronted.com." /></div>, "What went wrong, when no person did it"],
          ["Long (wraps)", <div style={{ maxWidth: 320 }}><ReasonNotice who="Kari Nilsen" text="Two lines on this invoice aren't in the contract. Remove the trading data feed and the travel line, then send it again." /></div>, "Wraps under itself"],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines dos={["Inside the row or panel the reason is about.", "Plain words: what's wrong and what to do."]} donts={["Don't use it for a blocking notice at the top of a drawer; that's Notice.", "Don't colour the row as well."]} />
      </Section>
    </div>
  ),
};
