import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type DashboardTab = "tracker" | "payroll" | "payments" | "invoices" | "approvals" | (string & {});

/** The main switch on each Latest dashboard (30 Nov) */
export const DASHBOARD_TABS = {
  /** Fronted admin, PFM (F1v63_FrontedAdminDashboard isPfm) */
  frontedPfm: [{ value: "tracker", label: "Workers" }, { value: "invoices", label: "Invoices" }, { value: "payments", label: "Payments" }],
  /** Client admin, PFM (F6v43_CompanyAdminDashboard isPfm) */
  clientPfm: [{ value: "workers", label: "Workers" }, { value: "approvals", label: "Approvals" }, { value: "payments", label: "Payments" }],
  /** Fronted admin, v6.3 */
  fronted: [{ value: "tracker", label: "Workers" }, { value: "payroll", label: "Payroll" }, { value: "payments", label: "Payments" }],
  /** Older version: Fronted admin, v6.1 */
  v61: [{ value: "tracker", label: "Workers" }, { value: "payroll", label: "Payroll" }],
} as const;

/**
 * Dashboard Header — the F1 welcome line and the main tab switch.
 * Title verbatim from AgentHeader (showPulse=false, showInput=false,
 * titleClassName "text-xl sm:text-2xl md:text-3xl"); the switch verbatim from
 * F1v61_FrontedAdminDashboard ("Workers | Payroll Tab Toggle") or, with `payments`, from
 * F1v63_FrontedAdminDashboard ("Workers | Payroll | Payments", contractors paid apart from
 * employees). Latest (30 Nov): one greeting on every dashboard, role-free ("Hi Joe, here's your team at Acme Corp"), and
 * the switch given as `items` (DASHBOARD_TABS); the list is max-w-full so it never runs off a phone.
 */
export function DashboardHeader({
  title = "Hi Joe, here's your team at Acme\u00A0Corp",
  tab = "tracker",
  onTabChange,
  payments = false,
  items,
}: {
  title?: string;
  tab?: DashboardTab;
  onTabChange?: (tab: DashboardTab) => void;
  /** Show the Payments tab (v6.3: contractor payments split from employee payroll). */
  payments?: boolean;
  /** The switch's tabs (DASHBOARD_TABS); without it, Workers | Payroll (| Payments) */
  items?: readonly { value: string; label: string }[];
}) {
  const tabs = items || (payments ? DASHBOARD_TABS.fronted : DASHBOARD_TABS.v61);
  return (
    <>
      <div className="flex flex-col items-center space-y-3 sm:space-y-4 px-4">
        <div className="text-center space-y-1 sm:space-y-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">{title}</h1>
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <p className="text-sm sm:text-base"><span className="text-muted-foreground"></span></p>
          </div>
        </div>
        <div className="w-full max-w-xl space-y-2 sm:space-y-3 px-4 sm:px-0 -mt-2 sm:-mt-3" />
      </div>

      <div className="flex items-center justify-center mt-1 pb-3">
        <Tabs value={tab} onValueChange={(v) => onTabChange?.(v as DashboardTab)}>
          <TabsList className={tabs.length === 3 ? "grid w-[380px] max-w-full grid-cols-3" : "grid w-[280px] max-w-full grid-cols-2"}>
            {tabs.map((t) => <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>)}
          </TabsList>
        </Tabs>
      </div>
    </>
  );
}
