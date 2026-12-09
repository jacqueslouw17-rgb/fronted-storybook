import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ContractorPaymentsRun } from "@/components/flows/payments-run";
import { wrap, eyebrow, note, PageHeader } from "./_docTable";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Screens/Templates — Payments run: the whole contractor run, review to paid, composed from Patterns/Payments run (review
 * table, invoice panels, lock dialog, payout table). Click a row, approve, Continue to payout, lock, mark paid.
 * The parts the prototype's markers point to stay in Patterns/Payments run.
 */
const meta: Meta = {
  id: "design-system-template-payments-run", title: "Screens/Templates/Payments run", parameters: { layout: "padded" }, globals: { theme: "interim" },
  decorators: [withResponsive("Payments run", {
    phone: "The period selector above the table; each contractor a row that scrolls sideways where the columns don't fit; the invoice panel opens full screen.",
    tablet: "The table at full width; the panel slides in from the right over it.",
    desktop: "The table with every column; the panel (440px) slides in from the right.",
    how: ["overflow-x-auto · Sheet w-full", "Sheet sm:max-w", "max-w-[1240px]"],
  })],
};
export default meta;
type Story = StoryObj;

export const PaymentsRun: Story = {
  name: "Payments run",
  render: () => (
    <div style={{ ...wrap, maxWidth: 1240 }}>
      <PageHeader category="Template" status="Beta" title="Payments run"
        lead={<>One contractor run from review to paid, end to end. Each step is a pattern in Patterns/Payments run; this page puts them on one screen as the Payments tab does.</>}
        meta="F1 v6.3 Payments tab (fronted-admin-v6-3-clone, workerScope contractor)" />
      <h3 style={eyebrow}>In review</h3>
      <ContractorPaymentsRun initial={{ phase: "review", approved: [], paid: [] }} />
      <h3 style={eyebrow}>Locked, paying out</h3>
      <ContractorPaymentsRun initial={{ phase: "locked", approved: ["emma", "aditi"], paid: [] }} />
      <p style={{ ...note, marginTop: 16 }}>The run's states, rows and panels are documented on Patterns/Payments run.</p>
    </div>
  ),
};

export const Phone: Story = phoneOf(PaymentsRun);
