import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DollarSign, Euro, PoundSterling, Users } from "lucide-react";
import { StatTile, StatTiles } from "@/components/patterns/stat-tile";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Stat tile (30 Nov). Source: src/components/patterns/stat-tile.tsx, the same file in the prototype
 *  (cadana/CadanaPayoutsDash: the balance per currency). */
const meta: Meta<typeof StatTile> = { id: "design-system-stat-tile", title: "Components/Stat tile", component: StatTile, tags: ["tile", "kpi", "summary"], parameters: { layout: "padded" }, argTypes: { icon: { control: false } } };
export default meta;
type Story = StoryObj<typeof StatTile>;

const BAL = (
  <StatTiles cols={3} wide>
    <StatTile label="USD available" icon={DollarSign} value="USD 24,500.00" sub="USD 8,200.00 being paid out" />
    <StatTile label="EUR available" icon={Euro} value="EUR 12,040.00" sub="None being paid out" />
    <StatTile label="GBP available" icon={PoundSterling} value="Nothing yet" empty sub="None being paid out" />
  </StatTiles>
);
const FOUR = (
  <StatTiles>
    <StatTile label="Workers" icon={Users} value="48" sub="3 starting this month" />
    <StatTile label="For review" value="6" sub="2 due today" />
    <StatTile label="Ready to pay" value="31" sub="USD 142,300.00" />
    <StatTile label="Paid this month" value="11" sub="USD 51,800.00" />
  </StatTiles>
);

export const StatTilePage: Story = {
  name: "Stat tile",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Stat tile"
        lead={<>One figure in a summary row: the label and an icon on top, the figure, one line under it. Stat tiles lays them out.</>}
        meta="src/components/patterns/stat-tile.tsx" 
        hero={<div style={{ width: "100%" }}>{FOUR}</div>} />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={220} rows={[
          ["Three in a row", BAL, "The client's Payouts dashboard: cols 3, wide (one row from 640px)"],
          ["Empty figure", <div style={{ maxWidth: 260 }}><StatTile label="GBP available" icon={PoundSterling} value="Nothing yet" empty sub="None being paid out" /></div>, "Words, not 0.00; the figure goes muted"],
          ["Four in a row", FOUR, "cols 4: 4 → 2 → 1"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive" sub="Toolbar → Viewport, or the phone story.">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Stat tiles is one column on a phone, two from 640px, then the given number from 1024px (4 → 2 → 1). A tile never shrinks its figure; it moves to the next row.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["At most four tiles, the figures that decide what to do next.", "One line under the figure: what's moving."]}
          donts={["Don't put buttons in a tile.", "Don't colour the figure by state.", "No chart inside a tile."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Read in order: label, figure, line. The icon is decoration (hidden from screen readers). Tabular figures keep amounts lined up.</p>
      </Section>
    </div>
  ),
};
export const Phone: Story = { name: "Stat tile · phone", parameters: { viewport: { defaultViewport: "mobile" } }, render: () => <div style={{ padding: 16 }}>{FOUR}</div> };
export const Playground: Story = { args: { label: "USD available", value: "USD 24,500.00", sub: "USD 8,200.00 being paid out" } };
