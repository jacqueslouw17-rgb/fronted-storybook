import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FrostedHeader } from "@/components/flows/contract-flow";
import { wrap, eyebrow, note, PageHeader } from "./_docTable";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Frosted header: the bar over the full-page flows (contract, onboarding): the Fronted logo and a close button,
 * pinned to the top; it frosts once the page scrolls (shared/FrostedHeader).
 */
const meta: Meta = { id: "design-system-frosted-header", title: "Patterns/Frosted header", parameters: { layout: "padded" }, globals: { theme: "interim" },
  decorators: [withResponsive("Frosted header", {
    phone: "px-6 py-4; logo h-5; the close button h-8 w-8, still a 32px target with its padding.",
    tablet: "From 640: px-8 py-6; logo h-6; close h-10 w-10.",
    desktop: "The same as tablet; the bar spans the page, its content at the page edges.",
    how: ["px-6 py-4 · h-5 · h-8 w-8", "sm:px-8 sm:py-6 · sm:h-6 · sm:h-10 sm:w-10", "fixed inset-x-0 top-0 z-50"],
  })] };
export default meta;
type Story = StoryObj;

export const FrostedHeaderPage: Story = {
  name: "Frosted header",
  render: () => (
    <div style={{ ...wrap, maxWidth: 1040 }}>
      <PageHeader category="Pattern" status="Stable" title="Frosted header"
        lead={<>The bar over the contract pages: the Fronted logo and a close button, pinned to the top; it frosts once the page scrolls.</>}
        meta="Verbatim from shared/FrostedHeader" />
      <div style={{ position: "relative", height: 96, transform: "translateZ(0)", border: "1px solid var(--ds-color-border)", borderRadius: 12, overflow: "hidden" }}>
        <FrostedHeader />
      </div>
      <p style={{ ...note, marginTop: 16 }}>fixed top-0 inset-x-0 z-50 px-6 sm:px-8 py-4 sm:py-6 · logo h-5 sm:h-6 · close ghost icon h-8 w-8 sm:h-10 sm:w-10.</p>
    </div>
  ),
};

export const Phone: Story = phoneOf(FrostedHeaderPage);
