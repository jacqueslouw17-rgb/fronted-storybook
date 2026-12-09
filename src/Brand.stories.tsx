import * as React from "react";
import { LookPage, LookLabel } from "./_look";
import type { Meta, StoryObj } from "@storybook/react";

/**
 * Brand — a single designed canvas of Fronted's strategy, on the Fronted brand.
 * Distilled from the CEO's "This is Fronted" (Notion · Company Overview) and fronted.com.
 * Read-only mirror — the living source stays in Notion. Locked to the Fronted brand identity.
 */
const meta: Meta = { id: "design-system-brand", title: "Brand", parameters: { layout: "fullscreen", options: { showPanel: false }, controls: { disable: true } } };
export default meta;
type Story = StoryObj;

/* brand tokens (Fronted :root) */
const LOGO = "https://cdn.prod.website-files.com/683ed5bafb6d925e61d1e818/68652122561ff150f9475f5d_Asset%2031%402x.avif";

const MODULES = [
  { stage: "Starter", name: "Recruitment", who: "First hire abroad", body: "Source and recruit key talent in the country, market or timezone you need. The entry point that converts naturally into EOR and Entity.", tint: "var(--ds-color-focus-ring)" },
  { stage: "Growth", name: "EOR + COR", who: "Build your team", body: "Hire employees or contractors with no local entity — contracts, payroll, benefits and compliance handled, one invoice a month.", tint: "#16a34a" },
  { stage: "Scale", name: "Entity as a Service", who: "Own your entity", body: "We set up and run your local entity across 40+ countries — bookkeeping, VAT, payroll, accounts, tax filings, compliance. On autopilot.", tint: "#7c3aed" },
];
const PILLARS: [string, string][] = [
  ["One partner, not ten vendors", "Recruitment, employment and entity in one system — no patchwork of providers."],
  ["Compliant by design", "Nordic standards applied globally: clear processes, transparency, trust — no surprises."],
  ["Fast execution", "Speed and flexibility are the core advantage. Move fast, without shortcuts."],
  ["The human touch", "When the stakes are high, customers reach experienced people — not chatbots."],
  ["Always productising", "A software-enabled service: every repeatable manual process becomes a product."],
];
const BEHAVIOURS = ["Be a good person", "Always be productising", "Take action, now", "Stay curious", "Be authentic"];
const VOICE_DO = ["Clear & direct — plain language, no jargon", "Warm & human — a person, not an account", "Confident, not hype — proof over adjectives", "Transparent — set expectations, no surprises"];
const VOICE_DONT = ["Corporate or legalistic wording", "Salesy superlatives & over-promising", "Cold, faceless “platform” tone", "Hiding cost, effort or caveats"];
const STATS: [string, string][] = [["$100M", "ARR ambition (2031)"], ["5,000", "employees on EOR"], ["1,000+", "entity customers"], ["125%+", "net revenue retention"]];

/* the screen pages' look (30 Nov): eyebrow, title, lead; each part a labelled panel of hairline rows; locked to Fronted */
export const BrandPage: Story = {
  name: "Brand",
  render: () => (
    <div data-theme="fronted">
      <LookPage eyebrow={["Brand", "Fronted", "Read-only mirror of Notion"]} title="The only partner you need to go global."
        lead="Mission: make operating in any country as easy as operating at home."
        links={<><a className="lk-a" href="https://app.notion.com/p/This-is-Fronted-1cbe1940ba3881aba56cd1f62d44ddc6" target="_blank" rel="noreferrer">This is Fronted ↗</a><a className="lk-a" href="https://fronted.com" target="_blank" rel="noreferrer">fronted.com ↗</a></>}>
        <img src={LOGO} alt="Fronted" style={{ height: 26, width: "auto", display: "block", marginTop: 20 }} />
        <div className="lk-stats">{STATS.map(([n, l]) => <div key={l} className="lk-stat"><b>{n}</b><span>{l}</span></div>)}</div>

        <LookLabel>Vision · the 2031 ambition</LookLabel>
        <div className="lk-panel lk-panel-pad" style={{ padding: "14px 16px" }}>
          <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}><b style={{ color: "var(--ds-color-heading)" }}>The global company operating system.</b> The one partner you need to go global, instead of five per country. The infrastructure layer that puts international operations on autopilot. <span style={{ color: "var(--ds-color-text-muted)" }}>Not a consultancy or a point solution.</span></p>
        </div>

        <LookLabel n={MODULES.length}>The growth ladder</LookLabel>
        <p className="lk-sub">One partner, from first hire to your own entity. Start where you are, no vendor switching as you grow.</p>
        <div className="lk-panel">
          {MODULES.map((m, i) => <div key={m.name} className="lk-row"><div><b>{i + 1} · {m.name}</b><small>{m.who}. {m.body}</small></div><span>{m.stage}</span></div>)}
        </div>

        <LookLabel n={3}>Why we exist</LookLabel>
        <div className="lk-panel">
          <div className="lk-row"><div><b>The problem</b><small>Going global is slow and risky. Companies stitch together a provider per country (recruiters, lawyers, payroll, accountants, EOR) with no single owner.</small></div><span>Why</span></div>
          <div className="lk-row"><div><b>Positioning</b><small>One partner for recruitment, employment and entity setup and management, so growth companies go abroad fast and compliant, without the patchwork.</small></div><span>What</span></div>
          <div className="lk-row"><div><b>Audience</b><small>Forward-leaning growth companies and scale-ups, Nordics first, EU and U.S.: founders, CEOs and People or HR leaders.</small></div><span>Who</span></div>
        </div>

        <LookLabel n={PILLARS.length}>Brand pillars</LookLabel>
        <div className="lk-panel">{PILLARS.map(([t, d]) => <div key={t} className="lk-row"><div><b>{t}</b><small>{d}</small></div></div>)}</div>

        <div className="lk-two">
          <div>
            <LookLabel n={BEHAVIOURS.length}>Behaviours</LookLabel>
            <div className="lk-panel">{BEHAVIOURS.map((b, i) => <div key={b} className="lk-row"><b>{b}</b><span>{i + 1}</span></div>)}</div>
          </div>
          <div>
            <LookLabel>Voice and tone</LookLabel>
            <div className="lk-panel">
              {VOICE_DO.map((x) => <div key={x} className="lk-row"><b style={{ fontWeight: 500 }}>{x}</b><span style={{ color: "var(--ds-tone-green-text)" }}>Do</span></div>)}
              {VOICE_DONT.map((x) => <div key={x} className="lk-row"><b style={{ fontWeight: 500 }}>{x}</b><span style={{ color: "var(--ds-feedback-danger-fg)" }}>Don't</span></div>)}
            </div>
          </div>
        </div>
      </LookPage>
    </div>
  ),
};
