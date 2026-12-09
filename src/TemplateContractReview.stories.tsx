import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ContractReviewBoard } from "@/components/flows/contract-flow";
import { wrap, eyebrow, note, PageHeader } from "./_docTable";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Screens/Templates — Contract review: the last step of drafting, every drafted contract then Send for signature
 * (contract-flow/ContractReviewBoard, F1 v6.1).
 */
const meta: Meta = { id: "design-system-template-contract-review", title: "Screens/Templates/Contract review", parameters: { layout: "padded" }, globals: { theme: "interim" },
  decorators: [withResponsive("Review board", {
    phone: "One card per contract, full width; name and fee stack; Previous and Send for signature full width at the bottom.",
    tablet: "Cards full width in one column; the buttons sit right, side by side.",
    desktop: "The same column, centred at its max width; nothing gets wider than the cards.",
  })] };
export default meta;
type Story = StoryObj;

export const ReviewBoard: Story = {
  name: "Review board",
  render: () => (
    <div style={{ ...wrap, maxWidth: 1040 }}>
      <PageHeader category="Template" status="Stable" title="Review contracts"
        lead={<>Every drafted contract, one card each (name, flag, role · country, fee and start date), then <b>Previous</b> or <b>Send for Signature</b>. Sending moves the candidates to Waiting for Signature on the pipeline.</>}
        meta="Verbatim from contract-flow/ContractReviewBoard" />
      <ContractReviewBoard />
    </div>
  ),
};

export const Phone: Story = phoneOf(ReviewBoard);
