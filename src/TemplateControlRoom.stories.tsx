import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { StageColumn, TodoList, STAGES, WORKERS } from "@/components/flows/control-room";
import { wrap, PageHeader } from "./_docTable";
import { Tiles, useLenses, inLens, TODO } from "./_controlRoomDemo";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Screens/Templates — Control room: the whole room, composed from Patterns/Control room (KPI tiles, pipeline cards,
 * To do). Control Center experiment, fronted-design-system /flows/control-center.
 */
const meta: Meta = {
  id: "design-system-template-control-room", title: "Screens/Templates/Control room", tags: ["dashboard", "pipeline"], parameters: { layout: "padded" },
  decorators: [withResponsive("Control room", {
    phone: "Tiles stack one per row, the pipeline scrolls sideways under them, To do drops below the pipeline.",
    tablet: "Tiles three per row, then two; the pipeline full width and scrolls sideways; To do below it.",
    desktop: "Five tiles in one row; the pipeline with To do (300px) beside it.",
    how: ["tiles auto-fit minmax(180px, 1fr)", "same; room one column below lg", "lg:grid-cols-[minmax(0,1fr)_300px]"],
  })],
};
export default meta;
type Story = StoryObj;

/** The whole room: tiles, the pipeline (scrolls sideways), To do beside it. Click tiles to filter, several at once */
export const ControlRoom: Story = {
  name: "Control room",
  render: () => {
    const [lenses, toggle] = useLenses();
    const shown = WORKERS.filter((w) => !lenses.length || lenses.some((l) => inLens(w, l)));
    return (
      <div style={{ ...wrap, maxWidth: 1240 }}>
        <PageHeader category="Template" status="Beta" title="Control room" lead={<>Fronted ops&rsquo; worker pipeline across every client. The tiles filter it, one or several at once; cards carry one tag, only where ops act.</>} meta="Control Center experiment · fronted-design-system /flows/control-center" />
        <div style={{ display: "grid", gap: 20 }}>
          <Tiles lenses={lenses} toggle={toggle} />
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="rounded-xl border border-[color:var(--ds-color-border)] bg-[color:var(--ds-color-surface)]" style={{ overflowX: "auto", padding: 12, display: "flex", gap: 12 }}>
              {STAGES.map((s) => <StageColumn key={s.id} stage={s.id} workers={shown.filter((w) => w.stage === s.id)} />)}
            </div>
            <TodoList groups={TODO} />
          </div>
        </div>
      </div>
    );
  },
};


export const Phone: Story = phoneOf(ControlRoom);
