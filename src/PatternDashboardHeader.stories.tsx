import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DashboardHeader as Header, DASHBOARD_TABS, type DashboardTab } from "@/components/flows/dashboard-header";
import { DocTable, Section, wrap, eyebrow, note, PageHeader } from "./_docTable";
import { phoneOf, Versions, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Dashboard header: the top of every admin dashboard, one greeting and the dashboard's main switch.
 * Latest (30 Nov) from F1v63_FrontedAdminDashboard and F6v43_CompanyAdminDashboard (PFM): "Hi Joe, here's your team at
 * Acme Corp", role-free, then Workers | Invoices | Payments (Fronted) or Workers | Approvals | Payments (the client).
 */
const meta: Meta = {
  id: "design-system-dashboard-header", title: "Patterns/Dashboard header", parameters: { layout: "padded" },
  decorators: [withResponsive("Dashboard header", {
    phone: "The greeting wraps to two lines at text-xl; the switch fills the width (max-w-full), three equal tabs.",
    tablet: "Greeting text-2xl on one line; the switch 380px, centred.",
    desktop: "Greeting text-3xl; the switch 380px, centred above the content.",
    how: ["text-xl · TabsList max-w-full grid-cols-3", "sm:text-2xl · w-[380px]", "md:text-3xl"],
  })],
};
export default meta;
type Story = StoryObj;

function Live({ items, initial }: { items: readonly { value: string; label: string }[]; initial: DashboardTab }) {
  const [tab, setTab] = React.useState<DashboardTab>(initial);
  return <Header items={items} tab={tab} onTabChange={setTab} />;
}

export const DashboardHeader: Story = {
  name: "Dashboard header",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Pattern" status="Stable" title="Dashboard header"
        lead={<>The top of every admin dashboard: one greeting, the same on every dashboard and role-free (“Hi Joe, here's your team at Acme Corp”), and under it the dashboard's main switch. The switch moves between kinds of content, so it is the page's one row of primary tabs.</>}
        meta="Latest from F1v63_FrontedAdminDashboard and F6v43_CompanyAdminDashboard (PFM) · AgentHeader without pulse or input" />

      <h3 style={eyebrow}>Fronted admin (PFM)</h3>
      <div className="py-6"><Live items={DASHBOARD_TABS.frontedPfm} initial="tracker" /></div>

      <h3 style={eyebrow}>Client admin (PFM)</h3>
      <div className="py-6"><Live items={DASHBOARD_TABS.clientPfm} initial="approvals" /></div>

      <h3 style={eyebrow}>Fronted admin (v6.3, employees and contractors)</h3>
      <div className="py-6"><Live items={DASHBOARD_TABS.fronted} initial="payments" /></div>

      <Section title="Parts">
        <DocTable head={["Part", "What", "Classes"]} rows={[
          ["Greeting", "Hi {first name}, here's your team at {company}. The company name keeps a non-breaking space.", "h1 text-xl sm:text-2xl md:text-3xl font-bold, centred"],
          ["Switch", "Three tabs, equal width; the chosen one is the white pill", "TabsList grid w-[380px] max-w-full grid-cols-3 · mt-1 pb-3"],
        ]} />
        <p style={{ ...note, marginTop: 12 }}>The switch is the Radix Tabs list the prototype draws. Components/Tabs → Pill tabs does the same job (primary tabs); new pages use Pill tabs.</p>
      </Section>

      <Versions>
        <p style={{ ...note, margin: "0 0 8px" }}>v6.1 (Workers | Payroll), with the greeting it had before 22 Nov.</p>
        <div className="py-6"><Header title="Welcome Joe, get to work at Acme Corp!" items={DASHBOARD_TABS.v61} tab="payroll" /></div>
      </Versions>
    </div>
  ),
};

export const Phone: Story = phoneOf(DashboardHeader);
