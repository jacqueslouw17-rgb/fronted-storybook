import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PipelineCard, TodoList, WORKERS, type Worker } from "@/components/flows/control-room";
import { Tiles, useLenses, TODO, type Lens } from "./_controlRoomDemo";
import { Typography } from "@/components/ui/typography/typography";
import { wrap, PageHeader } from "./_docTable";
import { Gallery } from "./_show";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Control room: the parts of Fronted ops' worker pipeline across every client (the whole room is
 * Screens/Templates/Control room) (Control Center experiment,
 * fronted-design-system /flows/control-center): KPI tiles that filter it, one or several at once; the pipeline's
 * own stages; calm cards; To do beside it. Built from Components/Typography and Components/Icon.
 */
const meta: Meta = {
  decorators: [withResponsive("KPI tiles", { phone: "Tiles one per row; pipeline cards keep their 184px width and sit two per row; To do full width.", tablet: "Tiles three per row, then two.", desktop: "Five tiles in one row (the whole room is Screens/Templates/Control room).", how: ["repeat(auto-fit, minmax(180px, 1fr))", "same", "same"] })],
   id: "design-system-control-room", title: "Patterns/Control room", tags: ["dashboard", "pipeline", "kpi", "filter", "list"], parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

/* the live tiles: click one or several to filter */
function LiveTiles({ start }: { start?: Lens[] }) { const [l, t] = useLenses(start); return <Tiles lenses={l} toggle={t} />; }

/** The page: the tiles live as the hero (click to filter), then the cards and To do as tiles */
export const KpiTiles: Story = {
  name: "KPI tiles",
  render: () => (
    <div style={{ ...wrap, maxWidth: 1240 }}>
      <PageHeader category="Patterns" status="Beta" title="Control room" lead="Ops' pipeline across every client: tiles that filter it, calm cards, To do beside it."
        hero={<div style={{ width: "100%" }}><LiveTiles /></div>} />
      <div style={{ marginTop: 40 }}>
        <Gallery items={[
          { caption: "One filter on", node: <div style={{ width: "100%" }}><LiveTiles start={["ops"]} /></div> },
          { caption: "Two filters on", node: <div style={{ width: "100%" }}><LiveTiles start={["ops", "overdue"]} /></div> },
          ...([["Ops' step", "o3"], ["With the worker", "o6"], ["Overdue", "o4"], ["Payroll ready", "o8"]] as const).map(([c, id]) => ({ caption: c, node: <PipelineCard worker={WORKERS.find((w) => w.id === id) as Worker} /> })),
          { caption: "To do", node: <div style={{ width: 300 }}><TodoList groups={TODO} /></div> },
          { caption: "Nothing to do", node: <div style={{ width: 300 }}><TodoList groups={[]} /></div> },
        ]} />
      </div>
    </div>
  ),
};

/** A card in each state it can be in: ops' own step (tag), waiting on the worker (no tag), overdue (warning edge and days), payroll ready */
export const PipelineCards: Story = {
  name: "Pipeline cards",
  render: () => (
    <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(4, 184px)", gap: 16 }}>
      {[
        ["Ops’ step", WORKERS.find((w) => w.id === "o3")!],
        ["With the worker", WORKERS.find((w) => w.id === "o6")!],
        ["Overdue", WORKERS.find((w) => w.id === "o4")!],
        ["Payroll ready", WORKERS.find((w) => w.id === "o8")!],
      ].map(([t, w]) => (
        <div key={t as string} style={{ display: "grid", gap: 8 }}>
          <Typography variant="overline" color="muted">{t as string}</Typography>
          <PipelineCard worker={w as Worker} />
        </div>
      ))}
    </div>
  ),
};

/** To do, with items and when nothing needs ops */
export const ToDo: Story = {
  name: "To do",
  render: () => (
    <div style={{ ...wrap, display: "grid", gridTemplateColumns: "300px 300px", gap: 24, alignItems: "start" }}>
      <TodoList groups={TODO} />
      <TodoList groups={[]} />
    </div>
  ),
};

export const Phone: Story = phoneOf(KpiTiles);
