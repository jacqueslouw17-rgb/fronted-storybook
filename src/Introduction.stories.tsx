import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { LookPage, LookLabel } from "./_look";
import { RowItem } from "@/components/patterns/row-item";
import { UnderlineTabs } from "@/components/patterns/tabs";
import { StatusPill } from "@/components/patterns/status-pill";
import { ShowStyle } from "./_show";
import thread from "./data/golden-thread.json";
import sf from "./data/screens-flows.json";

/**
 * Introduction (30 Nov, in the screen pages' look): the front door. Live counts from the golden thread and the screens and
 * flows data plus Storybook's own index, then the layers in order, each a row with its count, and the two brands.
 */
const meta: Meta = { id: "design-system-introduction", title: "Introduction", parameters: { layout: "fullscreen", options: { showPanel: false }, controls: { disable: true } } };
export default meta;
type Story = StoryObj;

const G = thread as unknown as { tokens: Record<string, unknown>; components: Record<string, { kind: string }>; screens: Record<string, unknown>; flows: Record<string, { kind: string }>; tickets: Record<string, unknown> };
const SF = sf as unknown as { screens: { id: string; states: { img: string | null }[] }[]; flows: { id: string; ways?: unknown[]; steps: { img: string | null }[] }[] };
const imgOf = (scr: string) => (SF.screens.find((x) => x.id === scr)?.states.find((x) => x.img) || { img: null }).img;
const stepsOf = (flw: string) => (SF.flows.find((x) => x.id === flw)?.steps || []).map((x) => x.img).filter(Boolean).slice(0, 3) as string[];

/* each layer's thumbnail: the real thing, not a description */
const INTRO_CSS = `
.in-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.in-card{display:flex;flex-direction:column;text-decoration:none;border:1px solid var(--ds-color-border);border-radius:14px;overflow:hidden;background:var(--ds-color-surface);transition:transform .16s ease,border-color .16s ease}
.in-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ds-color-heading) 30%,var(--ds-color-border))}
.in-card:focus-visible{outline:2px solid var(--ds-color-focus-ring);outline-offset:2px}
.in-thumb{aspect-ratio:16/10;background:var(--ds-color-surface-sunken);background-image:radial-gradient(color-mix(in srgb,var(--ds-color-border) 90%,transparent) 1px,transparent 1px);background-size:14px 14px;display:grid;place-items:center;overflow:hidden;position:relative}
.in-thumb>img{width:100%;height:100%;object-fit:cover;object-position:top}
.in-live{width:120%;max-width:520px;zoom:.68;display:grid;gap:8px;pointer-events:none}
.in-strip{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:92%}
.in-strip img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:6px;border:1px solid var(--ds-color-border);background:var(--ds-color-bg)}
.in-meta{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:12px 14px}
.in-meta b{font:600 14px/1.3 var(--ds-font-body);color:var(--ds-color-heading)}
.in-meta span{font:500 11.5px/1 var(--ds-font-mono);color:var(--ds-color-text-muted)}
@media (prefers-reduced-motion:reduce){.in-card{transition:none}.in-card:hover{transform:none}}
`;
function Swatches() {
  const sw = ["--ds-color-primary", "--ds-color-emphasis", "--ds-color-accent", "--ds-color-danger", "--ds-color-surface", "--ds-color-bg"];
  return <div className="in-live" style={{ justifyItems: "center" }}>
    <div style={{ display: "flex", gap: 6 }}>{sw.map((v) => <span key={v} style={{ width: 30, height: 30, borderRadius: 999, background: `var(${v})`, border: "1px solid var(--ds-color-border)" }} />)}</div>
    <div style={{ font: "600 34px/1 var(--ds-font-heading, var(--ds-font-body))", color: "var(--ds-color-heading)" }}>Aa</div>
  </div>;
}
const href = (id: string) => `?path=/story/${id}`;

/* Storybook's own index: how many component, pattern and template pages there are, and where each layer starts */
function useIndex() {
  const [idx, setIdx] = React.useState<Record<string, { type: string; title: string; id: string }> | null>(null);
  React.useEffect(() => { fetch("./index.json").then((r) => r.json()).then((d) => setIdx(d.entries)).catch(() => setIdx(null)); }, []);
  return idx;
}

function Intro() {
  const idx = useIndex();
  const titles = (pre: string) => idx ? [...new Set(Object.values(idx).filter((e) => e.type === "story" && e.title.startsWith(pre)).map((e) => e.title))] : [];
  const first = (pre: string, fb: string) => (idx && Object.values(idx).find((e) => e.type === "story" && e.title.startsWith(pre))?.id) || fb;
  const comps = Object.values(G.components);
  const nComp = idx ? titles("Components/").length : comps.filter((c) => c.kind === "component").length;
  const nPat = idx ? titles("Patterns/").length : comps.filter((c) => c.kind === "pattern").length;
  const nTpl = titles("Screens/Templates/").length;
  const nFlows = SF.flows.length, nWays = SF.flows.reduce((n, f) => n + (f.ways || []).length, 0);
  const stats: [number | string, string, string][] = [
    [Object.keys(G.tokens).length, "Tokens", "design-system-tokens--colors"],
    [nComp, "Components", first("Components/", "design-system-button--buttons")],
    [nPat, "Patterns", first("Patterns/", "design-system-state-card--state-card-page")],
    [nTpl || "–", "Templates", first("Screens/Templates/", "design-system-template-login--login")],
    [SF.screens.length, "Screens", "design-system-screen-contractor--scr-101"],
    [nFlows, "Flows", first("Flows/", "design-system-flow-contractor--flw-011")],
  ];
  const layers: [string, string, string, string][] = [
    ["Foundations", "Colour, type, spacing, radii, elevation, icons, responsive, themes", Object.keys(G.tokens).length + " tokens", "design-system-tokens--colors"],
    ["Components", "The parts every screen is built from: row item, tabs, status, notices, inputs", nComp + " pages", first("Components/", "design-system-button--buttons")],
    ["Patterns", "Parts reused across screens: lists with tabs, panels, tables, run steps", nPat + " pages", first("Patterns/", "design-system-state-card--state-card-page")],
    ["Templates", "Whole pages put together from patterns", (nTpl || "–") + " pages", first("Screens/Templates/", "design-system-template-login--login")],
    ["Screens", "Every screen ID with its states, Spec, rules and components", SF.screens.length + " screens", "design-system-screen-contractor--scr-101"],
    ["Flows", "Every flow ID, step by step, with its subflows and edge cases", `${nFlows} flows · ${nWays} branches`, first("Flows/", "design-system-flow-contractor--flw-011")],
  ];
  const flowImgs = stepsOf("FLW-011");
  const THUMB: Record<string, React.ReactNode> = {
    Foundations: <Swatches />,
    Components: <div className="in-live"><RowItem title="January invoice" meta="LH-2027-001" amount="EUR 5,050.00" status={{ label: "For review", tone: "warning" }} onOpen={() => {}} /><div style={{ display: "flex", gap: 6, justifyContent: "center" }}><StatusPill>Approved</StatusPill><StatusPill>Paid</StatusPill><StatusPill>Returned</StatusPill></div></div>,
    Patterns: <div className="in-live" style={{ background: "var(--ds-color-surface)", borderRadius: 12, padding: 12, border: "1px solid var(--ds-color-border)" }}><UnderlineTabs label="Your invoices" value="todo" onChange={() => {}} items={[{ value: "todo", label: "To do", count: 2 }, { value: "p", label: "In progress", count: 1 }, { value: "d", label: "Done", count: 5 }]} /><RowItem title="February invoice" amount="EUR 4,800.00" status={{ label: "Not sent", tone: "neutral" }} action={{ label: "Upload invoice" }} /></div>,
    Templates: imgOf("SCR-401") ? <img src={imgOf("SCR-401") as string} alt="" loading="lazy" /> : null,
    Screens: imgOf("SCR-101") ? <img src={imgOf("SCR-101") as string} alt="" loading="lazy" /> : null,
    Flows: <div className="in-strip">{flowImgs.map((u) => <img key={u} src={u} alt="" loading="lazy" />)}</div>,
  };
  const more: [string, string][] = [["Brand", "design-system-brand--brand-page"], ["Principles", "design-system-design-strategy--overview"], ["Inventory", "design-system-inventory--page"], ["Governance", "design-system-governance--overview"]];
  return (
    <LookPage eyebrow={["Fronted design system", "Two brands"]} title="Fronted design system"
      lead="Foundations to flows, the same code the prototype runs."
      links={<><a className="lk-a" href="https://fronted-flow-canvas.vercel.app/" target="_blank" rel="noreferrer">Open Fronted Studio ↗</a>{more.map(([n, id]) => <a key={id} className="lk-a" href={href(id)} target="_top">{n}</a>)}</>}>
      <div className="lk-stats">
        {stats.map(([n, l, id]) => <a key={l} className="lk-stat" href={href(id)} target="_top"><b>{n}</b><span>{l}</span></a>)}
      </div>
      <LookLabel n={layers.length}>Layers</LookLabel>
      <style>{INTRO_CSS}</style><ShowStyle />
      <div className="in-cards">
        {layers.map(([t, , n, id]) => (
          <a key={t} className="in-card" href={href(id)} target="_top">
            <div className="in-thumb">{THUMB[t]}</div>
            <div className="in-meta"><b>{t}</b><span>{n}</span></div>
          </a>
        ))}
      </div>
      <LookLabel n={2}>Brands</LookLabel>
      <div className="lk-two">
        {([["fronted", "Fronted", "Yellow pill buttons with black text, teal focus. The default."], ["interim", "First Launch", "Blue to purple buttons with light text."]] as const).map(([k, n, d]) => (
          <div key={k} data-theme={k} className="lk-panel lk-panel-pad" style={{ background: "var(--ds-color-surface)", color: "var(--ds-color-text)" }}>
            <div className="lk-sh" style={{ marginTop: 10 }}><span>{n}</span><span style={{ textTransform: "none" }}>data-theme="{k}"</span></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: "4px 0 10px" }}><Button size="sm">Primary</Button><Button size="sm" variant="outline">Outline</Button></div>
            <p className="lk-mono" style={{ margin: "0 0 10px" }}>{d}</p>
          </div>
        ))}
      </div>
    </LookPage>
  );
}

export const Overview: Story = { name: "Introduction", render: () => <Intro /> };
