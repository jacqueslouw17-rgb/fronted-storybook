import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AdminDashboardShell as Shell } from "@/components/flows/admin-dashboard-shell";
import { AdminTopbar } from "@/components/flows/admin-topbar";
import { DashboardHeader, DASHBOARD_TABS, type DashboardTab } from "@/components/flows/dashboard-header";
import { wrap, eyebrow, note, PageHeader } from "./_docTable";
import { phoneOf, Versions, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Screens/Templates — Admin dashboard: the page every admin dashboard is built in. Latest (30 Nov): the topbar, the
 * Dashboard header (one greeting, Workers | Approvals | Payments for the PFM client admin, F6v43_CompanyAdminDashboard),
 * then the chosen tab's content. The frame itself is AdminDashboardShell, from F1v61/F1v63_FrontedAdminDashboard.
 */
const meta: Meta = {
  id: "design-system-template-admin-dashboard", title: "Screens/Templates/Admin dashboard", parameters: { layout: "padded" },
  decorators: [withResponsive("Admin dashboard", {
    phone: "Topbar h-14 with the company switcher at 140px; content full width with page padding; the switch fills the width.",
    tablet: "Topbar h-16, switcher 280px; content full width.",
    desktop: "Content inside lg:px-16 xl:px-32; from lg the Workers tab fills the screen height and scrolls inside.",
    how: ["h-14 · w-[140px]", "sm:h-16 · sm:w-[280px]", "lg:h-screen · lg:px-16 xl:px-32 2xl:px-40"],
  })],
};
export default meta;
type Story = StoryObj;

const slot = (label: string, h: number) => (
  <div className="flex items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground" style={{ height: h }}>{label}</div>
);

function Dashboard({ items, initial }: { items: readonly { value: string; label: string }[]; initial: DashboardTab }) {
  const [tab, setTab] = React.useState<DashboardTab>(initial);
  const label = items.find((t) => t.value === tab)?.label || tab;
  return (
    <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: 16, overflow: "hidden", height: 560, transform: "translateZ(0)" }}>
      <Shell topbar={<AdminTopbar />} header={<DashboardHeader items={items} tab={tab} onTabChange={setTab} />}>
        {slot(`${label} tab`, 260)}
      </Shell>
    </div>
  );
}

export const AdminDashboard: Story = {
  name: "Admin dashboard",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Template" status="Stable" title="Admin dashboard"
        lead={<>The admin dashboards' page: the topbar, one greeting with the dashboard's switch under it, then what the chosen tab shows. Every admin dashboard (Fronted's and the client's) uses this frame; only the tabs and their content change.</>}
        meta="Latest: F6v43_CompanyAdminDashboard and F1v63_FrontedAdminDashboard (PFM) · frame AdminDashboardShell" />

      <h3 style={eyebrow}>Client admin (PFM): Workers | Approvals | Payments</h3>
      <Dashboard items={DASHBOARD_TABS.clientPfm} initial="approvals" />

      <h3 style={eyebrow}>Fronted admin (PFM): Workers | Invoices | Payments</h3>
      <Dashboard items={DASHBOARD_TABS.frontedPfm} initial="tracker" />

      <p style={{ ...note, marginTop: 16 }}>Shown inside a contained frame; in the flow it fills the viewport. Outer min-h-screen lg:h-screen flex-col · spacer h-16 · soft gradient background with two blur-3xl blobs · content max-w-[2376px] lg:px-16 xl:px-32 2xl:px-40 pt-28 pb-32 · body pt-6.</p>

      <Versions>
        <p style={{ ...note, margin: "0 0 8px" }}>v6.1: Workers | Payroll, and the greeting before 22 Nov.</p>
        <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: 16, overflow: "hidden", height: 460, transform: "translateZ(0)" }}>
          <Shell topbar={<AdminTopbar />} header={<DashboardHeader title="Welcome Joe, get to work at Acme Corp!" items={DASHBOARD_TABS.v61} tab="tracker" />}>
            {slot("tracker body", 200)}
          </Shell>
        </div>
      </Versions>
    </div>
  ),
};

export const Phone: Story = phoneOf(AdminDashboard);
