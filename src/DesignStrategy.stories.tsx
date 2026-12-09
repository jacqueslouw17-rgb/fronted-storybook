import type { Meta, StoryObj } from "@storybook/react";
import { PrincipleCardGrid } from "./principles";
import { LookPage } from "./_look";
import "./tokens.css";
import "./typography.css";

/**
 * Design Strategy — the "why" layer above Foundations, Components and Patterns.
 * Overview = the principle cards. Each card opens a principle's tabbed anatomy.
 */
const meta: Meta = { id: "design-system-design-strategy", title: "Design Strategy", parameters: { layout: "fullscreen" } };
export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => (
    <LookPage eyebrow={["Design strategy", "12 principles"]} title="Design strategy"
      lead="The principles behind the system. Each states an intent and carries the same anatomy; open one to step through it.">
      <PrincipleCardGrid />
    </LookPage>
  ),
};
