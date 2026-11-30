import * as React from "react";
import { KpiTile, KPI_ICONS, WORKERS, overdue, needsOps, type Worker } from "@/components/flows/control-room";

/* Control room demo data and the tile row, shared by Patterns/Control room and Screens/Templates/Control room */
export type Lens = "ops" | "worker" | "overdue" | "ready";
export const inLens = (w: Worker, l: Lens) => l === "ops" ? needsOps(w) : l === "worker" ? !needsOps(w) && w.stage !== "CERTIFIED" : l === "overdue" ? overdue(w) : w.stage === "CERTIFIED";
export const TODO = [
  { title: "Send the details form", items: [{ name: "Erik Nyström", detail: "🇸🇪 Fjord Health" }, { name: "Leah Novak", detail: "🇩🇪 Cardboard", days: 3 }] },
  { title: "Check compliance, send the contract", items: [{ name: "Oskar Lindgren", detail: "🇸🇪 Acme Corp" }, { name: "Hanna Virtanen", detail: "🇳🇴 Nordlys Studio AB", days: 3 }] },
  { title: "Start onboarding", items: [{ name: "Nora Bakke", detail: "🇳🇴 Fjord Health" }] },
];

export function Tiles({ lenses, toggle }: { lenses: Lens[]; toggle: (l: Lens | null) => void }) {
  const live = WORKERS.filter((w) => w.stage !== "CERTIFIED");
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
      <KpiTile label="In the pipeline" value={live.length} sub={`${live.filter((w) => w.origin === "client").length} added by clients`} icon={KPI_ICONS.pipeline} selected={!lenses.length} onToggle={() => toggle(null)} />
      <KpiTile label="Needs you" value={WORKERS.filter(needsOps).length} sub="Form, compliance, onboarding" icon={KPI_ICONS.needsYou} tone="warning" selected={lenses.includes("ops")} onToggle={() => toggle("ops")} />
      <KpiTile label="With workers" value={WORKERS.filter((w) => inLens(w, "worker")).length} sub="Details, signature, onboarding" icon={KPI_ICONS.withWorkers} selected={lenses.includes("worker")} onToggle={() => toggle("worker")} />
      <KpiTile label="Overdue" value={WORKERS.filter(overdue).length} sub="Longer than usual in a stage" icon={KPI_ICONS.overdue} tone="warning" selected={lenses.includes("overdue")} onToggle={() => toggle("overdue")} />
      <KpiTile label="Payroll ready" value={WORKERS.filter((w) => w.stage === "CERTIFIED").length} sub="This month" icon={KPI_ICONS.ready} tone="success" selected={lenses.includes("ready")} onToggle={() => toggle("ready")} />
    </div>
  );
}
export const useLenses = (initial: Lens[] = []) => {
  const [lenses, set] = React.useState<Lens[]>(initial);
  return [lenses, (l: Lens | null) => set((ls) => (l === null ? [] : ls.includes(l) ? ls.filter((x) => x !== l) : [...ls, l]))] as const;
};

