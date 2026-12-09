import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PillTabs, UnderlineTabs } from "@/components/patterns/tabs";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import "./tokens.css";
import "./typography.css";
import { DocTable, Guidelines, PageHeader, Section, wrap as docWrap } from "./_docTable";
import { Guidance } from "./guidance";

/**
 * Components — Tabs (Radix, verbatim ui/tabs).
 * Section switcher. TabsList is h-8 bg-muted/30 p-0.5 (scrollable on mobile). Two
 * active styles: neutral (bg-background) and primary-highlighted (bg-primary/[0.08]).
 */
const meta: Meta = { id: "design-system-tabs", title: "Components/Tabs", parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

const wrap: React.CSSProperties = { fontFamily: "var(--ds-font-body)", color: "var(--ds-color-text)", maxWidth: 940, padding: 4 };
const th: React.CSSProperties = { textAlign: "left", padding: "10px 16px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", background: "var(--ds-color-surface-sunken)", borderBottom: "1px solid var(--ds-color-border)" };
const td: React.CSSProperties = { padding: "18px 16px", borderBottom: "1px solid var(--ds-color-border)", verticalAlign: "top" };
const note: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 11, color: "var(--ds-color-text-muted)" };

const neutral = "text-xs h-7 px-3 data-[state=active]:bg-background";
const primary = "text-xs h-7 px-3 flex-1 sm:flex-none whitespace-nowrap hover:text-foreground data-[state=active]:bg-primary/[0.08] data-[state=active]:text-emphasis data-[state=active]:border data-[state=active]:border-primary/30 data-[state=active]:shadow-none";

export const TabsStory: Story = {
  name: "Base tabs (Radix)",
  render: () => (
    <div style={wrap}>
      <PageHeader
        category="Components"
        status="Stable"
        title="Tabs"
        lead={<>
        Section switcher. A muted track (<code>h-8 bg-muted/30 p-0.5</code>) holds pill triggers; the active one lifts.
        </>}
      />

      <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: "var(--ds-radius-card)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><th style={{ ...th, width: 190 }}>Variant</th><th style={th}>Example</th><th style={{ ...th, width: 250 }}>Active style</th></tr></thead>
          <tbody>
            <tr style={{ background: "var(--ds-color-surface)" }}>
              <td style={{ ...td, fontSize: 13, fontWeight: 600 }}>Neutral</td>
              <td style={td}>
                <Tabs defaultValue="overview"><TabsList className="h-8 bg-muted/30 p-0.5 w-auto justify-start"><TabsTrigger value="overview" className={neutral}>Overview</TabsTrigger><TabsTrigger value="payout" className={neutral}>Payout</TabsTrigger><TabsTrigger value="subs" className={neutral}>Submissions</TabsTrigger></TabsList><TabsContent value="overview" className="mt-0 pt-2 text-sm text-muted-foreground">Overview panel.</TabsContent><TabsContent value="payout" className="mt-0 pt-2 text-sm text-muted-foreground">Payout.</TabsContent><TabsContent value="subs" className="mt-0 pt-2 text-sm text-muted-foreground">Submissions.</TabsContent></Tabs>
              </td>
              <td style={{ ...td, ...note }}>data-[state=active]:bg-background (white pill)</td>
            </tr>
            <tr style={{ background: "var(--ds-color-bg)" }}>
              <td style={{ ...td, fontSize: 13, fontWeight: 600 }}>Primary-highlighted</td>
              <td style={td}>
                <Tabs defaultValue="all"><TabsList className="h-8 bg-muted/30 p-0.5 w-auto justify-start"><TabsTrigger value="all" className={primary}>All workers</TabsTrigger><TabsTrigger value="eor" className={primary}>EOR</TabsTrigger><TabsTrigger value="contractor" className={primary}>Contractors</TabsTrigger></TabsList><TabsContent value="all" className="mt-0 pt-2 text-sm text-muted-foreground">All.</TabsContent><TabsContent value="eor" className="mt-0 pt-2 text-sm text-muted-foreground">EOR.</TabsContent><TabsContent value="contractor" className="mt-0 pt-2 text-sm text-muted-foreground">Contractors.</TabsContent></Tabs>
              </td>
              <td style={{ ...td, ...note }}>data-[state=active]:bg-primary/[0.08] text-emphasis border-primary/30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ ...note, marginTop: 12 }}>List: h-8 bg-muted/30 p-0.5 · triggers text-xs h-7 px-3 · mobile: overflow-x-auto scrollbar-hide, flex-1 to fill.</p>
      <Guidance k="tabs" />
    </div>
  ),
};

/* 30 Nov: the two kinds of tabs, one job each (src/components/patterns/tabs.tsx, the same file in the prototype) */
function Underline({ items, start }: { items: { value: string; label: string; count?: number }[]; start?: string }) {
  const [v, setV] = React.useState(start || items[0].value);
  return <UnderlineTabs label="Status" items={items} value={v} onChange={setV} />;
}
function Pill({ items, start }: { items: { value: string; label: string; count?: number }[]; start?: string }) {
  const [v, setV] = React.useState(start || items[0].value);
  return <PillTabs label="Show" items={items} value={v} onChange={setV} />;
}
const PAY = [{ value: "todo", label: "To do", count: 2 }, { value: "progress", label: "In progress", count: 0 }, { value: "done", label: "Done", count: 5 }];
const REVIEW = [{ value: "review", label: "For review", count: 3 }, { value: "ready", label: "Ready", count: 12 }, { value: "waiting", label: "Waiting for", count: 1 }];

export const PillTabsPage: Story = {
  name: "Pill tabs",
  render: () => (
    <div style={docWrap}>
      <PageHeader category="Components" status="Beta" title="Pill tabs"
        lead="Primary tabs: switch between kinds of content on a page (Invoices | Employee requests). A rounded track; the chosen one is a white pill. One row of them per page, at the top of what they switch."
        meta="src/components/patterns/tabs.tsx · PillTabs" 
        hero={<Pill items={[{ value: "inv", label: "Invoices", count: 4 }, { value: "req", label: "Employee requests", count: 2 }]} />} phoneStory="design-system-tabs--phone" />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={240} rows={[
          ["Two kinds", <Pill items={[{ value: "inv", label: "Invoices", count: 4 }, { value: "req", label: "Employee requests", count: 2 }]} />, "Client admin's Approvals (F63_ApprovalsSwitch)"],
          ["Without counts", <Pill items={[{ value: "a", label: "Contractors" }, { value: "b", label: "Employees" }]} />, "A count of 0 isn't shown"],
          ["Three", <Pill items={[{ value: "a", label: "Workers" }, { value: "b", label: "Approvals" }, { value: "c", label: "Payments" }]} start="b" />, "At most four"],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines dos={["Switch what the page shows.", "Keep labels to one or two words."]} donts={["Don't filter a list by status with pills; that's Underline tabs.", "Don't nest pill tabs inside pill tabs."]} />
      </Section>
    </div>
  ),
};

export const UnderlineTabsPage: Story = {
  name: "Underline tabs",
  render: () => (
    <div style={docWrap}>
      <PageHeader category="Components" status="Beta" title="Underline tabs"
        lead="Secondary tabs: filter one list by status. Text with a thin underline under the chosen one, each with its count. Lighter than pill tabs, so they sit under them when a page has both."
        meta="src/components/patterns/tabs.tsx · UnderlineTabs (was F63_STATUS_FILTER)" 
        hero={<Underline items={PAY} />} phoneStory="design-system-tabs--phone" />
      <Section title="States">
        <DocTable head={["State", "Example", "Notes"]} wLast={240} rows={[
          ["Pay Dashboard", <Underline items={PAY} />, "To do | In progress | Done (DPD07)"],
          ["Review", <Underline items={REVIEW} />, "For review | Ready | Waiting for (Fronted's Payments)"],
          ["Empty tab chosen", <Underline items={PAY} start="progress" />, "A tab with 0 can still be chosen; its list shows the empty state"],
          ["Under pill tabs", <div style={{ display: "grid", gap: 14 }}><Pill items={[{ value: "inv", label: "Invoices", count: 4 }, { value: "req", label: "Employee requests", count: 2 }]} /><Underline items={REVIEW} /></div>, "Primary switches what's shown; secondary filters it"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>On a phone both kinds stay on one line and scroll sideways; they never wrap. Check with Toolbar → Viewport → Mobile.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["Always show the count.", "Order by what comes first: To do, In progress, Done."]} donts={["Don't use the segmented tinted bar for status filters; it's retired for these.", "Don't add icons."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>role="tablist" with an aria-label; each tab is role="tab" with aria-selected. The chosen one is marked by weight and underline, not colour alone. Visible focus ring.</p>
      </Section>
    </div>
  ),
};

export const Phone: Story = {
  name: "Tabs · phone",
  parameters: { viewport: { defaultViewport: "mobile" } },
  render: () => <div style={{ display: "grid", gap: 14, padding: 16 }}><Pill items={[{ value: "inv", label: "Invoices", count: 4 }, { value: "req", label: "Employee requests", count: 2 }, { value: "x", label: "Adjustments", count: 1 }]} /><Underline items={[...REVIEW, { value: "paid", label: "Paid", count: 40 }]} /></div>,
};
