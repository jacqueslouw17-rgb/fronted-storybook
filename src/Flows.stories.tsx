import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { LookPage, LookLabel } from "./_look";
import sf from "./data/screens-flows.json";

/**
 * Flows · Overview (30 Nov, was "Product Flows"): every main flow by role, its flow ID on the right, each opening its own
 * page under Flows/<role>; then the prototype builds the flows run in. In the screen pages' look.
 */
const meta: Meta = { id: "design-system-flow-overview", title: "Flows/Overview", parameters: { layout: "fullscreen", options: { showPanel: false }, controls: { disable: true } } };
export default meta;
type Story = StoryObj;

type F = { id: string; name: string; role?: string; goal: string; steps: { img: string | null }[]; ways?: unknown[] };
const FLOWS = (sf as unknown as { flows: F[] }).flows;
const ROLES = ["Contractor", "Employee", "Client admin", "Fronted admin", "Internal", "Other"];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");
const story = (f: F) => `?path=/story/design-system-flow-${slug(f.role || "other")}--${f.id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const clean = (n: string) => n.replace(/\s*\(DEV-\d+\)$/, "");

const FL_CSS = `
.fl-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:14px}
.fl-card{display:flex;flex-direction:column;text-decoration:none;border:1px solid var(--ds-color-border);border-radius:14px;overflow:hidden;background:var(--ds-color-surface);transition:transform .16s ease,border-color .16s ease}
.fl-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ds-color-heading) 30%,var(--ds-color-border))}
.fl-card:focus-visible{outline:2px solid var(--ds-color-focus-ring);outline-offset:2px}
.fl-card .i{aspect-ratio:16/10;background:var(--ds-color-surface-sunken);overflow:hidden}
.fl-card img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.fl-card .t{padding:10px 12px 12px;display:grid;gap:4px}
.fl-card b{font:600 13px/1.35 var(--ds-font-body);color:var(--ds-color-heading)}
.fl-card span{font:500 11px/1.3 var(--ds-font-mono);color:var(--ds-color-text-muted)}
@media (prefers-reduced-motion:reduce){.fl-card{transition:none}.fl-card:hover{transform:none}}
`;
const PROTO = "https://fronted-prototypes.vercel.app";
const BUILDS: [string, string, string][] = [
  ["Fronted admin", "Worker pipeline, contracts and signing, payroll run, approvals", "/flows/fronted-admin-dashboard-v6-3-clone"],
  ["Client admin", "Workers, approvals and payments", "/flows/company-admin-dashboard-v4-3"],
  ["Contractor", "Pay Dashboard: invoices, payouts", "/candidate-dashboard-contractor-v8-3"],
  ["Employee", "Pay Dashboard: payslips, adjustments", "/candidate-dashboard-employee-v8-1"],
];

export const Overview: Story = {
  name: "Overview",
  render: () => (
    <LookPage eyebrow={["Flows", FLOWS.length + " main flows"]} title="Flows"
      lead="Every flow by role, from its first screen."
      links={<a className="lk-a" href="https://fronted-flow-canvas.vercel.app/" target="_blank" rel="noreferrer">Open Fronted Studio ↗</a>}>
      <style>{FL_CSS}</style>
      {ROLES.map((r) => {
        const list = FLOWS.filter((f) => (f.role || "Other") === r);
        if (!list.length) return null;
        return (
          <React.Fragment key={r}>
            <LookLabel n={list.length}>{r}</LookLabel>
            <div className="fl-cards">
              {list.map((f) => { const img = (f.steps.find((x) => x.img) || { img: null }).img; return (
                <a key={f.id} className="fl-card" href={story(f)} target="_top" title={f.goal || undefined}>
                  <div className="i">{img && <img src={img} alt="" loading="lazy" />}</div>
                  <div className="t"><b>{clean(f.name)}</b><span>{f.id} · {f.steps.length} {f.steps.length === 1 ? "step" : "steps"}{(f.ways || []).length ? ` · ${(f.ways || []).length} branches` : ""}</span></div>
                </a>
              ); })}
            </div>
          </React.Fragment>
        );
      })}
      <LookLabel n={BUILDS.length}>Prototype builds</LookLabel>
      <div className="lk-panel">
        {BUILDS.map(([n, d, path]) => <a key={n} className="lk-row" href={PROTO + path} target="_blank" rel="noreferrer"><div><b>{n}</b><small>{d}</small></div><span>Open ↗</span></a>)}
      </div>
    </LookPage>
  ),
};
