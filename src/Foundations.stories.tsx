import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ChevronDown, Pencil, Trash2, X, ListPlus, type LucideIcon } from "lucide-react";
import { PageHeader } from "./_docTable";
import { TokenTable, bar, box, shadow, sample } from "./_tokenTables";
import "./tokens.css";
import "./typography.css";

/**
 * Foundations — token reference for the Fronted design system.
 * Source: fronted.com (Webflow). Components consume the SEMANTIC layer
 * (--ds-*); primitives (--p-*) are the raw ramps.
 */
const meta: Meta = { id: "design-system-tokens", title: "Foundations", parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

const wrap: React.CSSProperties = { fontFamily: "var(--ds-font-body)", color: "var(--ds-color-text)", maxWidth: 1000 };
const grid = (min = 150): React.CSSProperties => ({ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 14 });
const card: React.CSSProperties = { border: "1px solid var(--ds-color-border)", borderRadius: 12, overflow: "hidden", background: "#fff" };
const mono: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 11, color: "var(--ds-color-text-muted)" };
const eyebrow: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", margin: "32px 0 10px" };

/* readable label colour on a swatch */
function darkOn(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) > 150;
}

type Stop = { step: string; hex: string; anchor?: boolean };
function Ramp({ name, family, stops }: { name: string; family: string; stops: Stop[] }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
        <strong style={{ fontSize: 13 }}>{name}</strong>
        <span style={mono}>--p-{family}-*</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(64px, 1fr))", gap: 4 }}>
        {stops.map((s) => (
          <div key={s.step} title={`--p-${family}-${s.step} · ${s.hex}`}
               style={{ height: 56, borderRadius: 6, background: s.hex, border: "1px solid rgba(0,0,0,.06)",
                        display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 6,
                        outline: s.anchor ? "2px solid var(--ds-color-heading)" : "none", outlineOffset: 1 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: darkOn(s.hex) ? "#111" : "#fff" }}>{s.step}</span>
            <span style={{ fontSize: 9, fontFamily: "var(--ds-font-mono)", color: darkOn(s.hex) ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.7)" }}>{s.hex}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* anchor flag (3rd item) = shade is referenced by a semantic / action / feedback token */
const NEUTRAL: Stop[] = [["0","#FFFFFF",1],["50","#FAFAFB",1],["100","#F7F7F7",1],["200","#ECECEE"],["300","#E2E2E2",1],["400","#CACBCF",1],["500","#9A9CA3"],["600","#6B7280",1],["700","#4B4D54"],["800","#333333"],["900","#1E1E1E",1],["950","#0F1011",1]].map(([step,hex,a]) => ({ step: step as string, hex: hex as string, anchor: !!a }));
const YELLOW: Stop[] = [["50","#FFFCF2",1],["100","#FFF7E0",1],["200","#FFF2D7"],["300","#FEECA6",1],["400","#FBDE7E",1],["500","#F2C94C",1],["600","#D9A92E"],["700","#B08520"],["800","#855F18",1],["900","#5C4011"]].map(([step,hex,a]) => ({ step: step as string, hex: hex as string, anchor: !!a }));
const TEAL: Stop[] = [["50","#ECF4F4",1],["100","#CFE5E5"],["200","#A6CDCE",1],["300","#74ABAE"],["400","#45898D"],["500","#226A6E",1],["600","#134E51",1],["700","#0C3E41",1],["800","#083638"],["900","#063033"],["950","#041F21"]].map(([step,hex,a]) => ({ step: step as string, hex: hex as string, anchor: !!a }));
const GREEN: Stop[] = [["50","#ECFDF5",1],["100","#D1FAE5"],["200","#A7F3D0",1],["300","#6EE7B7"],["400","#34D399"],["500","#10B981"],["600","#059669",1],["700","#047857",1],["800","#006147"],["900","#064E3B"]].map(([step,hex,a]) => ({ step: step as string, hex: hex as string, anchor: !!a }));
const ROSE: Stop[] = [["50","#FEF2F2",1],["100","#FCE4E3"],["200","#F9CBCA",1],["300","#F3A6A4"],["400","#EA7C79"],["500","#DC5450"],["600","#C23B37",1],["700","#9B2D2A"],["800","#7A2422"],["900","#5A1B19"]].map(([step,hex,a]) => ({ step: step as string, hex: hex as string, anchor: !!a }));

function SemSwatch({ name, varName }: { name: string; varName: string }) {
  return (
    <div style={card}>
      <div style={{ height: 56, background: `var(${varName})`, borderBottom: "1px solid var(--ds-color-border)" }} />
      <div style={{ padding: "7px 10px" }}>
        <div style={{ fontSize: 12, fontWeight: 600 }}>{name}</div>
        <div style={mono}>{varName}</div>
      </div>
    </div>
  );
}

function Feedback({ kind, label }: { kind: string; label: string }) {
  return (
    <div style={{ background: `var(--ds-feedback-${kind}-bg)`, border: `1px solid var(--ds-feedback-${kind}-border)`, color: `var(--ds-feedback-${kind}-fg)`, borderRadius: 10, padding: "10px 14px", fontSize: 13, fontWeight: 500 }}>
      {label}
      <div style={{ ...mono, color: `var(--ds-feedback-${kind}-fg)`, opacity: .8 }}>--ds-feedback-{kind}-*</div>
    </div>
  );
}

/* Theme-reactive brand roles — these read live --ds-* tokens, so the whole block
   flips when you switch Theme in the toolbar (First Launch = blue, Fronted = yellow). */
function BrandTile({ label, role, bg, fg = "var(--ds-color-text)", ring }: { label: string; role: string; bg: string; fg?: string; ring?: boolean }) {
  return (
    <div style={card}>
      <div style={{ height: 72, background: bg, display: "flex", alignItems: "flex-end", padding: 8,
                    outline: ring ? "3px solid var(--ds-color-focus-ring)" : "none", outlineOffset: -6 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: fg, background: "rgba(255,255,255,.75)", borderRadius: 4, padding: "1px 5px" }}>{role}</span>
      </div>
      <div style={{ padding: "7px 10px", borderTop: "1px solid var(--ds-color-border)" }}>
        <div style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
      </div>
    </div>
  );
}

function BrandHero() {
  return (
    <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: 16, overflow: "hidden", marginBottom: 4 }}>
      <div style={{ padding: "12px 16px", background: "var(--ds-color-surface-accent)", borderBottom: "1px solid var(--ds-color-border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Brand roles — reflect the active theme</strong>
        <span style={mono}>switch Theme in the toolbar ↑ to flip these</span>
      </div>
      <div style={{ padding: 16 }}>
        <div style={grid(150)}>
          <BrandTile label="Primary action" role="--ds-action-primary-bg" bg="var(--ds-action-primary-bg)" />
          <BrandTile label="Primary solid" role="--ds-color-primary" bg="var(--ds-color-primary)" />
          <BrandTile label="Accent surface" role="--ds-color-surface-accent" bg="var(--ds-color-surface-accent)" />
          <BrandTile label="Focus ring" role="--ds-color-focus-ring" bg="var(--ds-color-surface)" ring />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginTop: 16 }}>
          <button style={{ height: 38, padding: "0 18px", borderRadius: "var(--ds-radius-button)", background: "var(--ds-action-primary-bg)", color: "var(--ds-action-primary-fg)", fontFamily: "var(--ds-font-ui)", fontSize: 14, fontWeight: 500, border: "none" }}>Primary button</button>
          <span style={{ fontSize: 13, padding: "3px 10px", borderRadius: 999, background: "var(--ds-color-surface-accent)", color: "var(--ds-color-text)", border: "1px solid var(--ds-color-border)" }}>Accent chip</span>
          <span style={mono}>First Launch → blue · Fronted Brand → yellow</span>
        </div>
      </div>
    </div>
  );
}

export const Colors: Story = {
  render: () => (
    <div style={wrap}>
      <PageHeader
        category="Foundations"
        title="Color"
        lead={<>Two layers. <b>Brand roles</b> are assigned per theme and <b>swap</b> when you change Theme — primary is blue in First Launch, yellow in Fronted Brand. The <b>palette</b> beneath is a fixed reference: the same raw ramps in both themes.</>}
        meta="Brand roles read live --ds-* tokens · palette = raw --p-* ramps"
      />

      <BrandHero />

      <h3 style={{ ...eyebrow, marginTop: 22 }}>Palette — fixed reference (same in both themes)</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 12px", maxWidth: 700 }}>One ramp per hue (50→900). <b style={{ outline: "2px solid var(--ds-color-heading)", outlineOffset: 1, padding: "0 4px", borderRadius: 3 }}>Outlined</b> shades are steps a token references; the rest are reserve. Hue → role is assigned by the active theme above, not fixed here.</p>
      <Ramp name="Neutral" family="neutral" stops={NEUTRAL} />
      <Ramp name="Yellow" family="yellow" stops={YELLOW} />
      <Ramp name="Teal" family="teal" stops={TEAL} />
      <Ramp name="Green" family="green" stops={GREEN} />
      <Ramp name="Rose" family="rose" stops={ROSE} />

      <h3 style={eyebrow}>Semantic — text, surface &amp; border</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text)", margin: "0 0 12px", maxWidth: 680 }}>
        Text, surface &amp; border are <b>neutral</b> — no hue. Text shades by role + WCAG: body <code>#1E1E1E</code> (AAA) · subtext <code>#6B7280</code> (AA 4.83:1) · disabled <code>#CACBCF</code> (exempt). The single exception is one <b>accent surface</b> (soft yellow wash) for accented section headers; everything else stays neutral, and brand teal appears only as the focus ring and info feedback.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "70px 1fr", gap: "10px 16px", alignItems: "center", maxWidth: 640 }}>
        <span style={mono}>Text</span>
        <div style={grid(130)}>
          <SemSwatch name="text (body)" varName="--ds-color-text" />
          <SemSwatch name="muted (subtext)" varName="--ds-color-text-muted" />
          <SemSwatch name="disabled" varName="--ds-color-text-disabled" />
        </div>
        <span style={mono}>Surface</span>
        <div style={grid(130)}>
          <SemSwatch name="bg (page)" varName="--ds-color-bg" />
          <SemSwatch name="surface" varName="--ds-color-surface" />
          <SemSwatch name="sunken" varName="--ds-color-surface-sunken" />
        </div>
        <span style={mono}>Accent</span>
        <div style={grid(130)}>
          <SemSwatch name="accent (yellow-50)" varName="--ds-color-surface-accent" />
          <SemSwatch name="accent hover" varName="--ds-color-surface-accent-hover" />
        </div>
        <span style={mono}>Border</span>
        <div style={grid(130)}>
          <SemSwatch name="border" varName="--ds-color-border" />
          <SemSwatch name="strong" varName="--ds-color-border-strong" />
        </div>
      </div>

      <h3 style={eyebrow}>Action</h3>
      <div style={grid()}>
        <SemSwatch name="primary" varName="--ds-action-primary-bg" />
        <SemSwatch name="primary hover" varName="--ds-action-primary-bg-hover" />
        <SemSwatch name="primary active" varName="--ds-action-primary-bg-active" />
        <SemSwatch name="secondary text" varName="--ds-action-secondary-fg" />
        <SemSwatch name="secondary hover fill" varName="--ds-action-secondary-bg-hover" />
      </div>

      <h3 style={eyebrow}>Feedback</h3>
      <div style={grid(190)}>
        <Feedback kind="success" label="Success" />
        <Feedback kind="warning" label="Warning" />
        <Feedback kind="danger" label="Danger" />
        <Feedback kind="info" label="Info" />
      </div>

      <h3 style={eyebrow}>Feedback in Tailwind</h3>
      <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--ds-color-text)", maxWidth: 720, margin: "0 0 10px" }}>
        Every feedback token is a Tailwind colour, <code>feedback-&lt;kind&gt;-&lt;role&gt;</code> (kind: success, warning, danger, info; role: bg, fg, border, solid), mixed with transparent so opacity modifiers work. Warning and info use these, never raw <code>amber-500</code> or <code>sky-500</code>: the theme decides the colour, so the First Launch theme restyles them too.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10, maxWidth: 900 }}>
        {[
          ["Warning pill", "bg-feedback-warning-solid/15 text-feedback-warning-fg", "amber-500/15 · amber-800", "For review"],
          ["Info pill", "bg-feedback-info-solid/10 text-feedback-info-fg", "sky-500/12 (no fill) · sky-800", "Being paid out"],
          ["Warning notice", "border-feedback-warning-solid/30 bg-feedback-warning-solid/5 text-foreground", "amber-500/30 · amber-500/5", "Check this before you approve."],
          ["Warning card", "border-feedback-warning-solid/35 bg-feedback-warning-solid/[0.035] text-feedback-warning-fg", "amber-500/35 · amber-500/[0.035]", "More information needed"],
          ["Info wash", "border-feedback-info-border bg-feedback-info-bg text-feedback-info-fg", "sky-50 · sky-200 · sky-800", "Usually arrives in 1 to 2 working days"],
        ].map(([label, cls, was, sample]) => (
          <div key={label} style={{ border: "1px solid var(--ds-color-border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>{label}</div>
            <span className={`inline-flex rounded-full border border-transparent px-2 py-0.5 text-[11px] font-medium ${cls}`}>{sample}</span>
            <div style={{ ...mono, marginTop: 8 }}>{cls}</div>
            <div style={{ ...mono, opacity: .7 }}>was {was}</div>
          </div>
        ))}
      </div>

      <h3 style={eyebrow}>Roles in Tailwind</h3>
      <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--ds-color-text)", maxWidth: 720, margin: "0 0 10px" }}>
        Every Tailwind colour reads a <code>--ds-color-*</code> token, so there is one source per brand. <code>bg-primary/10</code> and other opacity modifiers still work (the token is mixed with transparent).
      </p>
      <div style={grid(170)}>
        {[["bg-background", "--ds-color-bg"], ["text-foreground", "--ds-color-text"], ["bg-card", "--ds-color-surface"], ["bg-muted", "--ds-color-surface-sunken"], ["text-muted-foreground", "--ds-color-text-muted"], ["border-border", "--ds-color-border"], ["border-input", "--ds-color-input"], ["ring-ring", "--ds-color-focus-ring"], ["bg-primary", "--ds-color-primary"], ["text-primary-foreground", "--ds-color-primary-fg"], ["text-emphasis", "--ds-color-emphasis"], ["bg-secondary", "--ds-color-secondary"], ["bg-accent", "--ds-color-accent"], ["bg-destructive", "--ds-color-danger"], ["bg-success", "--ds-color-success"], ["bg-warning", "--ds-color-warning"]].map(([cls, v]) => <SemSwatch key={cls} name={cls} varName={v} />)}
      </div>

      <h3 style={eyebrow}>Tones — status and role tags</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text)", margin: "0 0 10px", maxWidth: 700 }}>Fill, outline and text for each hue, the same in both brands (statuses don't rebrand). Tailwind: <code>bg-accent-green-fill</code>, <code>border-accent-green-outline</code>, <code>text-accent-green-text</code>.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {["green", "yellow", "amber", "blue", "purple"].map((h) => (
          <span key={h} style={{ display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
            <span style={{ fontSize: 12, padding: "2px 10px", borderRadius: 999, background: `var(--ds-tone-${h}-fill)`, color: `var(--ds-tone-${h}-text)`, border: `1px solid color-mix(in srgb, var(--ds-tone-${h}-outline) 30%, transparent)` }}>{h[0].toUpperCase() + h.slice(1)}</span>
            <span style={mono}>--ds-tone-{h}-*</span>
          </span>
        ))}
      </div>

      <h3 style={eyebrow}>Usage rules</h3>
      <ul style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ds-color-text)", paddingLeft: 18, maxWidth: 720 }}>
        <li>Components reference <b>semantic</b> tokens (<code>--ds-*</code>, or the Tailwind roles that read them) only; never raw ramps, hex or <code>hsl(var(--…))</code> in component CSS.</li>
        <li>Primary (yellow) carries <b>black / teal text only</b> — never white (1.18:1 fails).</li>
        <li>Muted text needs ≥4.5:1 — keep it on white / neutral-50; on tinted bars use <code>--ds-color-text</code>.</li>
        <li>Feedback <code>fg</code> shades are pre-picked for AA on their <code>bg</code>. Decorative accents (400/500) take a dark foreground.</li>
        <li>Warning and info come from the feedback tokens (<code>bg-feedback-warning-solid/15</code>, <code>text-feedback-info-fg</code>), never raw amber / sky.</li>
        <li>Use ramp steps for states: 300 base → 400 hover → 500 active; 50/100 for tints; 600–900 for text.</li>
      </ul>
    </div>
  ),
};

type TypeRow = { cls: string; role: string; font: string; size: string; weight: string; track: string };
const TYPE: TypeRow[] = [
  { cls: "ds-display", role: "Display", font: "Clash", size: "60 / 64", weight: "600", track: "-2%" },
  { cls: "ds-h1", role: "H1", font: "Clash", size: "48 / 56", weight: "600", track: "-2%" },
  { cls: "ds-h2", role: "H2", font: "Clash", size: "36 / 44", weight: "600", track: "-1%" },
  { cls: "ds-h3", role: "H3", font: "Clash", size: "28 / 36", weight: "600", track: "-1%" },
  { cls: "ds-h4", role: "H4", font: "Clash", size: "24 / 32", weight: "600", track: "0" },
  { cls: "ds-h5", role: "H5", font: "Clash", size: "20 / 28", weight: "600", track: "0" },
  { cls: "ds-h6", role: "H6", font: "Clash", size: "16 / 24", weight: "600", track: "0" },
  { cls: "ds-body-lg", role: "Body L", font: "Inter", size: "18 / 28", weight: "400", track: "0" },
  { cls: "ds-body", role: "Body", font: "Inter", size: "16 / 24", weight: "400", track: "0" },
  { cls: "ds-body-sm", role: "Body S", font: "Inter", size: "14 / 20", weight: "400", track: "0" },
  { cls: "ds-label", role: "Label", font: "Inter", size: "14 / 20", weight: "500", track: "0" },
  { cls: "ds-caption", role: "Caption", font: "Inter", size: "12 / 16", weight: "400", track: "0" },
  { cls: "ds-overline", role: "Overline", font: "Inter", size: "12 / 16", weight: "600", track: "+8%" },
];

export const Typography: Story = {
  render: () => (
    <div style={wrap}>
      <PageHeader
        category="Foundations"
        title="Typography"
        lead={<>Modular scale (base 16) — tightens for body, widens toward display. Two typefaces, by role: <b>Clash Display</b> for content headings only (display, H1–H6); <b>Inter</b> for all product &amp; component text — body, labels, inputs, placeholders, buttons, even component headers.</>}
        meta="Every line-height is a multiple of 4px → text sits on the baseline grid"
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", margin: "0 0 12px" }}>
        {[
          ["Regular 400", "body, placeholders"],
          ["Medium 500", "labels, button text"],
          ["Semibold 600", "headings, emphasis"],
        ].map(([w, u]) => (
          <span key={w} style={{ fontSize: 13 }}>
            <b style={{ fontWeight: w.includes("400") ? 400 : w.includes("500") ? 500 : 600 }}>{w}</b>
            <span style={{ color: "var(--ds-color-text-muted)" }}> — {u}</span>
          </span>
        ))}
      </div>
      <p style={{ ...mono, marginBottom: 18 }}>Every line-height is a multiple of 4px → text sits on the same baseline grid as spacing.</p>

      {/* header */}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 64px 72px 44px 44px", gap: 10, alignItems: "end", padding: "0 0 6px", borderBottom: "1px solid var(--ds-color-border)" }}>
        <div style={mono}>sample</div>
        <div style={mono}>font</div>
        <div style={mono}>size / lh</div>
        <div style={mono}>weight</div>
        <div style={mono}>track</div>
      </div>
      {TYPE.map((t) => (
        <div key={t.cls} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 64px 72px 44px 44px", gap: 10, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--ds-color-border)" }}>
          <div style={{ minWidth: 0 }}>
            <div className={t.cls} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {t.role === "Overline" ? "Section overline" : "Scale your company globally"}
            </div>
            <div style={mono}>.{t.cls}</div>
          </div>
          <div style={mono}>{t.font}</div>
          <div style={mono}>{t.size}</div>
          <div style={mono}>{t.weight}</div>
          <div style={mono}>{t.track}</div>
        </div>
      ))}
      <h3 style={eyebrow}>Type scale (tokens)</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>What text-xs … text-4xl mean in both repos: size, line height and tracking are --ds tokens; both Tailwind configs read them.</p>
      <TokenTable rows={[{ token: "--ds-text-xs", use: "text-xs", preview: sample("text-xs") }, { token: "--ds-text-sm", use: "text-sm", preview: sample("text-sm") }, { token: "--ds-text-base", use: "text-base", preview: sample("text-base") }, { token: "--ds-text-lg", use: "text-lg", preview: sample("text-lg") }, { token: "--ds-text-xl", use: "text-xl", preview: sample("text-xl") }, { token: "--ds-text-2xl", use: "text-2xl", preview: sample("text-2xl") }, { token: "--ds-text-3xl", use: "text-3xl", preview: sample("text-3xl") }, { token: "--ds-text-4xl", use: "text-4xl", preview: sample("text-4xl") }]} />
      <div style={{ height: 14 }} />
      <TokenTable rows={[{ token: "--ds-leading-xs", use: "text-xs" }, { token: "--ds-tracking-xs", use: "text-xs" }, { token: "--ds-leading-sm", use: "text-sm" }, { token: "--ds-tracking-sm", use: "text-sm" }, { token: "--ds-leading-base", use: "text-base" }, { token: "--ds-tracking-base", use: "text-base" }, { token: "--ds-leading-lg", use: "text-lg" }, { token: "--ds-tracking-lg", use: "text-lg" }, { token: "--ds-leading-xl", use: "text-xl" }, { token: "--ds-tracking-xl", use: "text-xl" }, { token: "--ds-leading-2xl", use: "text-2xl" }, { token: "--ds-tracking-2xl", use: "text-2xl" }, { token: "--ds-leading-3xl", use: "text-3xl" }, { token: "--ds-tracking-3xl", use: "text-3xl" }, { token: "--ds-leading-4xl", use: "text-4xl" }, { token: "--ds-tracking-4xl", use: "text-4xl" }]} />
      <div style={{ height: 14 }} />
      <TokenTable rows={[{ token: "--ds-leading-tight" }, { token: "--ds-leading-snug" }, { token: "--ds-leading-normal" }, { token: "--ds-leading-relaxed" }, { token: "--ds-tracking-tight" }, { token: "--ds-tracking-normal" }, { token: "--ds-tracking-wide" }]} />
      <h3 style={eyebrow}>Weights</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>font-normal, font-medium, font-semibold, font-bold.</p>
      <TokenTable rows={[{ token: "--ds-weight-regular", preview: (v) => <span style={{ fontWeight: v as unknown as number }}>Pay date 28 Feb</span> }, { token: "--ds-weight-medium", preview: (v) => <span style={{ fontWeight: v as unknown as number }}>Pay date 28 Feb</span> }, { token: "--ds-weight-semibold", preview: (v) => <span style={{ fontWeight: v as unknown as number }}>Pay date 28 Feb</span> }, { token: "--ds-weight-bold", preview: (v) => <span style={{ fontWeight: v as unknown as number }}>Pay date 28 Feb</span> }]} />
      <h3 style={eyebrow}>Headings</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>Content headings (h1, h2, .ds-heading). The brands differ here: Fronted in Clash Display, First Launch in Inter, tighter.</p>
      <TokenTable rows={[{ token: "--ds-heading-font" }, { token: "--ds-heading-weight" }, { token: "--ds-heading-tracking" }, { token: "--ds-font-ui", use: "body and controls" }, { token: "--ds-font-mono" }]} />
    </div>
  ),
};

type SpaceRow = { t: string; px: number; use?: string };
const SPACE: SpaceRow[] = [
  { t: "0", px: 0 },
  { t: "0-5", px: 2, use: "micro · hairline inset, icon nudge" },
  { t: "1", px: 4, use: "tight gap" },
  { t: "2", px: 8, use: "compact inset" },
  { t: "3", px: 12, use: "control inset" },
  { t: "4", px: 16, use: "default gap · card padding" },
  { t: "5", px: 20 },
  { t: "6", px: 24, use: "section gap" },
  { t: "7", px: 28 },
  { t: "8", px: 32, use: "block gap" },
  { t: "9", px: 36 },
  { t: "10", px: 40 },
  { t: "11", px: 44 },
  { t: "12", px: 48, use: "group gap" },
  { t: "14", px: 56 },
  { t: "16", px: 64, use: "layout gap" },
  { t: "20", px: 80 },
  { t: "24", px: 96, use: "section rhythm" },
  { t: "32", px: 128, use: "page band" },
];

type RadiusRow = { r: string; px: string; role?: string };
const RADII: RadiusRow[] = [
  { r: "none", px: "0" },
  { r: "xs", px: "2" },
  { r: "sm", px: "4" },
  { r: "md", px: "8", role: "input" },
  { r: "lg", px: "12", role: "card · rounded btn" },
  { r: "xl", px: "16", role: "sheet" },
  { r: "2xl", px: "20" },
  { r: "pill", px: "∞", role: "button · chip" },
];

export const SpacingAndRadii: Story = {
  name: "Spacing & Radii",
  render: () => {
    const srow: React.CSSProperties = { display: "grid", gridTemplateColumns: "84px 44px minmax(0, 1fr)", gap: 14, alignItems: "center", padding: "5px 0" };
    return (
      <div style={wrap}>
        <PageHeader
          category="Foundations"
          title="Spacing & Radii"
          lead={<>One <b>4px base grid</b> drives every gap, inset and line-height. Token index = px ÷ 4 (the <code>0-5</code> micro step = 2px). Tight steps (0→6) handle component insets; the wider jumps (7→32) handle layout rhythm.</>}
          meta="Same grid as type line-heights → vertical rhythm stays consistent"
        />

        <h3 style={{ ...eyebrow, marginTop: 4 }}>Spacing scale</h3>
        <div style={{ display: "grid", gridTemplateColumns: "84px 44px minmax(0, 1fr)", gap: 14, paddingBottom: 6, borderBottom: "1px solid var(--ds-color-border)" }}>
          <div style={mono}>token</div><div style={mono}>px</div><div style={mono}>bar · usage</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {SPACE.map((s) => (
            <div key={s.t} style={{ ...srow, borderBottom: "1px solid var(--ds-color-bg)" }}>
              <span style={mono}>space-{s.t}</span>
              <span style={{ ...mono, color: "var(--ds-color-text)" }}>{s.px}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <div style={{ width: `var(--p-space-${s.t})`, height: 14, background: "var(--p-yellow-400)", borderRadius: 2, flex: "none", outline: s.px === 0 ? "1px dashed var(--ds-color-border-strong)" : "none" }} />
                {s.use && <span style={{ ...mono, minWidth: 0 }}>{s.use}</span>}
              </div>
            </div>
          ))}
        </div>

        <h3 style={eyebrow}>Radii</h3>
        <div style={grid(112)}>
          {RADII.map((r) => (
            <div key={r.r} style={{ textAlign: "center" }}>
              <div style={{ height: 60, background: "var(--p-yellow-300)", border: "1px solid var(--ds-color-border-strong)", borderRadius: `var(--p-radius-${r.r})` }} />
              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 6 }}>{r.r} · {r.px}{r.px !== "∞" && r.px !== "0" ? "px" : ""}</div>
              <div style={{ ...mono, color: r.role ? "var(--ds-color-text-muted)" : "transparent" }}>{r.role ?? "·"}</div>
            </div>
          ))}
        </div>

        <h3 style={eyebrow}>Radius roles</h3>
        <p style={{ fontSize: 13, color: "var(--ds-color-text)", margin: "0 0 8px", maxWidth: 680 }}>
          Each component category points at <b>one</b> primitive, so radius stays consistent everywhere a category appears.
        </p>
        <ul style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ds-color-text)", paddingLeft: 18 }}>
          <li><code>--ds-radius-button</code> / <code>--ds-radius-chip</code> = <b>pill</b> — buttons, CTAs, chips, tags, badges.</li>
          <li><code>--ds-radius-input</code> = <b>md (8)</b> — inputs, selects, menus.</li>
          <li><code>--ds-radius-card</code> = <b>lg (12)</b> — cards, popovers; also the <code>rounded</code> button shape.</li>
          <li><code>--ds-radius-sheet</code> = <b>xl (16)</b> — modals, dialogs.</li>
        </ul>

        <h3 style={eyebrow}>Elevation</h3>
        <div style={grid(160)}>
          {[{ s: "sm", u: "subtle raise · inputs" }, { s: "md", u: "cards · popovers" }, { s: "lg", u: "modals · hover lift" }].map(({ s, u }) => (
            <div key={s} style={{ textAlign: "center" }}>
              <div style={{ height: 60, background: "#fff", borderRadius: 12, boxShadow: `var(--p-shadow-${s})` }} />
              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8 }}>shadow-{s}</div>
              <div style={mono}>{u}</div>
            </div>
          ))}
        </div>
        <h3 style={eyebrow}>Spacing tokens</h3>
        <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>The 2pt grid both Tailwind configs read (p-4, gap-2.5, h-9 …). The same in both brands.</p>
        <TokenTable rows={[{ token: "--ds-space-0", use: "0", preview: bar }, { token: "--ds-space-0-5", use: "0.5", preview: bar }, { token: "--ds-space-1", use: "1", preview: bar }, { token: "--ds-space-1-5", use: "1.5", preview: bar }, { token: "--ds-space-2", use: "2", preview: bar }, { token: "--ds-space-2-5", use: "2.5", preview: bar }, { token: "--ds-space-3", use: "3", preview: bar }, { token: "--ds-space-3-5", use: "3.5", preview: bar }, { token: "--ds-space-4", use: "4", preview: bar }, { token: "--ds-space-5", use: "5", preview: bar }, { token: "--ds-space-6", use: "6", preview: bar }, { token: "--ds-space-7", use: "7", preview: bar }, { token: "--ds-space-8", use: "8", preview: bar }, { token: "--ds-space-9", use: "9", preview: bar }, { token: "--ds-space-10", use: "10", preview: bar }, { token: "--ds-space-11", use: "11", preview: bar }, { token: "--ds-space-12", use: "12", preview: bar }, { token: "--ds-space-14", use: "14", preview: bar }, { token: "--ds-space-16", use: "16", preview: bar }, { token: "--ds-space-18", use: "18", preview: bar }, { token: "--ds-space-20", use: "20", preview: bar }, { token: "--ds-space-24", use: "24", preview: bar }, { token: "--ds-space-28", use: "28", preview: bar }, { token: "--ds-space-32", use: "32", preview: bar }, { token: "--ds-space-36", use: "36", preview: bar }, { token: "--ds-space-40", use: "40", preview: bar }, { token: "--ds-space-44", use: "44", preview: bar }, { token: "--ds-space-48", use: "48", preview: bar }, { token: "--ds-space-52", use: "52", preview: bar }, { token: "--ds-space-56", use: "56", preview: bar }, { token: "--ds-space-60", use: "60", preview: bar }, { token: "--ds-space-64", use: "64", preview: bar }, { token: "--ds-space-72", use: "72", preview: bar }, { token: "--ds-space-80", use: "80", preview: bar }, { token: "--ds-space-96", use: "96", preview: bar }]} />
        <h3 style={eyebrow}>Radius tokens</h3>
        <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>The scale (rounded-sm … rounded-2xl) and the role radii, per brand. The role radii are where the brands differ.</p>
        <TokenTable rows={[{ token: "--ds-radius-scale-none", use: "rounded-none", preview: box }, { token: "--ds-radius-scale-sm", use: "rounded-sm", preview: box }, { token: "--ds-radius-scale-default", use: "rounded", preview: box }, { token: "--ds-radius-scale-md", use: "rounded-md", preview: box }, { token: "--ds-radius-scale-lg", use: "rounded-lg", preview: box }, { token: "--ds-radius-scale-xl", use: "rounded-xl", preview: box }, { token: "--ds-radius-scale-2xl", use: "rounded-2xl", preview: box }, { token: "--ds-radius-scale-full", use: "rounded-full", preview: box }, { token: "--ds-radius-button", use: "rounded-button", preview: box }, { token: "--ds-radius-chip", use: "rounded-chip", preview: box }, { token: "--ds-radius-input", use: "rounded-input", preview: box }, { token: "--ds-radius-control", use: "rounded-control", preview: box }, { token: "--ds-radius-card", use: "rounded-card", preview: box }, { token: "--ds-radius-sheet", use: "rounded-sheet", preview: box }]} />
      </div>
    );
  },
};

/* Elevation (30 Nov): the four shadows, as tokens */
export const Elevation: Story = {
  render: () => (
    <div style={wrap}>
      <PageHeader category="Foundations" title="Elevation" lead="Four shadows, lightest to heaviest. Most surfaces sit flat on a border; a shadow means the thing floats above the page." meta="--ds-shadow-* · .shadow-subtle / card / elevated / overlay" />
      <div style={{ ...grid(200), marginTop: 20 }}>
        {[["subtle", "Inputs, quiet controls"], ["card", "Cards that lift on hover"], ["elevated", "Menus, popovers"], ["overlay", "Sheets, dialogs"]].map(([k, use]) => (
          <div key={k} style={{ background: "var(--ds-color-surface)", borderRadius: "var(--ds-radius-card)", boxShadow: `var(--ds-shadow-${k})`, padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{k}</div>
            <div style={{ fontSize: 12, color: "var(--ds-color-text-muted)", margin: "4px 0 10px" }}>{use}</div>
            <div style={mono}>--ds-shadow-{k}</div>
          </div>
        ))}
      </div>
        <h3 style={eyebrow}>Shadow tokens</h3>
        <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>shadow-subtle, shadow-card, shadow-elevated, shadow-overlay (plain utilities). The same in both brands; the prototype\'s dark mode deepens them.</p>
      <TokenTable rows={[{ token: "--ds-shadow-subtle", preview: shadow }, { token: "--ds-shadow-card", preview: shadow }, { token: "--ds-shadow-elevated", preview: shadow }, { token: "--ds-shadow-overlay", preview: shadow }]} />
    </div>
  ),
};

/* Motion & sizes (30 Nov): every other decision both Tailwind configs read from tokens.css */
export const MotionAndSizes: Story = {
  name: "Motion & sizes",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Foundations" title="Motion & sizes"
        lead="Motion, control sizes, borders, the disabled state, layers and breakpoints: each a token both repos read, the same in both brands today." />
      <h3 style={eyebrow}>Motion</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>transition (duration-150 by default), duration-200, duration-300; ease-in-out (the default), ease-out, ease-in.</p>
      <TokenTable rows={[{ token: "--ds-duration-fast", use: "duration-150, the default" }, { token: "--ds-duration-base", use: "duration-200" }, { token: "--ds-duration-slow", use: "duration-300" }, { token: "--ds-ease-standard", use: "ease-in-out" }, { token: "--ds-ease-out", use: "ease-out" }, { token: "--ds-ease-in", use: "ease-in" }]} />
      <h3 style={eyebrow}>Control sizes</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>h-control-sm / md / lg (button and input heights), h-row, size-icon-sm / md / lg.</p>
      <TokenTable rows={[{ token: "--ds-size-control-sm", use: "small button", preview: bar }, { token: "--ds-size-control-md", use: "button", preview: bar }, { token: "--ds-size-control-lg", use: "large button, input", preview: bar }, { token: "--ds-size-row", use: "list row", preview: bar }, { token: "--ds-size-icon-sm", use: "icon in text", preview: bar }, { token: "--ds-size-icon-md", use: "icon", preview: bar }, { token: "--ds-size-icon-lg", use: "icon, large", preview: bar }]} />
      <h3 style={eyebrow}>Borders, disabled, layers</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>border (1px) and border-2; opacity-disabled; z-raised … z-toast.</p>
      <TokenTable rows={[{ token: "--ds-border-width", use: "border" }, { token: "--ds-border-width-strong", use: "border-2" }, { token: "--ds-opacity-disabled", use: "opacity-disabled" }, { token: "--ds-z-raised", use: "z-raised" }, { token: "--ds-z-sticky", use: "z-sticky" }, { token: "--ds-z-dropdown", use: "z-dropdown" }, { token: "--ds-z-overlay", use: "z-overlay" }, { token: "--ds-z-dialog", use: "z-dialog" }, { token: "--ds-z-toast", use: "z-toast" }]} />
      <h3 style={eyebrow}>Breakpoints</h3>
      <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 10px", maxWidth: 680 }}>sm, md, lg, xl, 2xl: both Tailwind configs build their screens from these.</p>
      <TokenTable rows={[{ token: "--ds-bp-sm", use: "sm:" }, { token: "--ds-bp-md", use: "md:" }, { token: "--ds-bp-lg", use: "lg:" }, { token: "--ds-bp-xl", use: "xl:" }, { token: "--ds-bp-2xl", use: "2xl:" }]} />
    </div>
  ),
};

type IconRow = { C: LucideIcon; name: string; use: string };
const ICONS: IconRow[] = [
  { C: ChevronDown, name: "ChevronDown", use: "Dropdowns & disclosure — Field select, config type" },
  { C: Pencil,      name: "Pencil",      use: "Edit a field (hover action)" },
  { C: Trash2,      name: "Trash2",      use: "Remove a field / option (destructive)" },
  { C: X,           name: "X",           use: "Close the panel · remove an option" },
  { C: ListPlus,    name: "ListPlus",    use: "Empty state — add your first field" },
];
const ICON_SIZES = [12, 16, 20, 24];
const ICON_STATES: { label: string; color: string; token: string; C: LucideIcon }[] = [
  { label: "Default",  color: "var(--ds-color-text-muted)",     token: "--ds-color-text-muted",    C: Pencil },
  { label: "Strong",   color: "var(--ds-color-text)",           token: "--ds-color-text",          C: Pencil },
  { label: "Brand",    color: "var(--p-teal-600)",              token: "--p-teal-600",             C: ChevronDown },
  { label: "Danger",   color: "var(--ds-feedback-danger-fg)",   token: "--ds-feedback-danger-fg",  C: Trash2 },
  { label: "Disabled", color: "var(--ds-color-text-disabled)",  token: "--ds-color-text-disabled", C: Pencil },
];

export const Icons: Story = {
  render: () => {
    const cell: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ds-color-text)" };
    const cols = "1fr repeat(4, 56px)";
    const act: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: 8 };
    return (
      <div style={wrap}>
        <PageHeader
          category="Foundations"
          title="Icons"
          lead={<>One icon set: <b>Lucide React</b> (2px stroke, rounded). Icons draw with <code>currentColor</code>, so colour carries the state. Sized on the 4px grid.</>}
          meta={`import { Pencil } from "lucide-react" · size = 12 · 16 · 20 · 24`}
        />

        <h3 style={{ ...eyebrow, marginTop: 4 }}>Sizes</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 28, marginBottom: 10 }}>
          {ICON_SIZES.map((s) => (
            <div key={s} style={{ textAlign: "center" }}>
              <div style={{ height: 28, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ds-color-text)" }}><Pencil size={s} /></div>
              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8 }}>{s}px</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", maxWidth: 700, margin: "0 0 8px" }}>
          In product today: <b>14px</b> inline actions (edit / remove), <b>18px</b> controls (chevron, close), <b>24px</b> feature / empty-state. Keep the tap target ≥ 24px even when the glyph is 14 (Fitts’s Law) — pair small icons with a hover-revealed hit area.
        </p>

        <h3 style={eyebrow}>In use — across components &amp; patterns</h3>
        <div style={{ ...card, maxWidth: 760 }}>
          <div style={{ display: "grid", gridTemplateColumns: cols, gap: 14, padding: "10px 16px", background: "var(--ds-color-surface-sunken)" }}>
            <div style={mono}>icon · where</div>
            {ICON_SIZES.map((s) => <div key={s} style={{ ...mono, textAlign: "center" }}>{s}</div>)}
          </div>
          {ICONS.map(({ C, name, use }) => (
            <div key={name} style={{ display: "grid", gridTemplateColumns: cols, gap: 14, alignItems: "center", padding: "12px 16px", borderTop: "1px solid var(--ds-color-border)" }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{name}</div>
                <div style={mono}>{use}</div>
              </div>
              {ICON_SIZES.map((s) => <div key={s} style={cell}><C size={s} /></div>)}
            </div>
          ))}
        </div>

        <h3 style={eyebrow}>Colour = state</h3>
        <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 12px", maxWidth: 700 }}>
          Icons don’t carry their own colour — they inherit the text colour, so the same glyph reads default, brand, danger or disabled by context.
        </p>
        <div style={grid(120)}>
          {ICON_STATES.map(({ label, color, token, C }) => (
            <div key={label} style={card}>
              <div style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "center", color, background: "#fff" }}><C size={22} /></div>
              <div style={{ padding: "7px 10px", borderTop: "1px solid var(--ds-color-border)" }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
                <div style={mono}>{token}</div>
              </div>
            </div>
          ))}
        </div>

        <h3 style={eyebrow}>As an action — ghost icon button</h3>
        <p style={{ fontSize: 13, color: "var(--ds-color-text-muted)", margin: "0 0 12px", maxWidth: 700 }}>
          How edit / remove appear on a field: 14px glyph in a 24px hit area, transparent at rest, tinted on hover (remove goes danger).
        </p>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {[
            { name: "Edit · rest",   C: Pencil, s: { ...act, background: "transparent", color: "var(--ds-color-text-muted)" } },
            { name: "Edit · hover",  C: Pencil, s: { ...act, background: "var(--ds-color-surface-sunken)", color: "var(--ds-color-text)" } },
            { name: "Remove · rest", C: Trash2, s: { ...act, background: "transparent", color: "var(--ds-color-text-muted)" } },
            { name: "Remove · hover",C: Trash2, s: { ...act, background: "var(--ds-feedback-danger-bg)", color: "var(--ds-feedback-danger-fg)" } },
          ].map(({ name, C, s }) => (
            <div key={name} style={{ textAlign: "center" }}>
              <div style={{ height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={s}><C size={14} /></span></div>
              <div style={{ ...mono, marginTop: 6 }}>{name}</div>
            </div>
          ))}
        </div>

        <h3 style={eyebrow}>Guidelines</h3>
        <ul style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ds-color-text)", paddingLeft: 18, maxWidth: 720 }}>
          <li>One library only — <b>Lucide</b>. Don’t mix icon sets or restyle the 2px stroke.</li>
          <li>Size to context: <b>14</b> inline actions · <b>16</b> default · <b>18–20</b> controls · <b>24</b> feature / empty-state.</li>
          <li>Colour comes from <code>currentColor</code>: muted at rest, foreground on hover, teal for brand / disclosure, rose for destructive, disabled grey.</li>
          <li>Every icon-only control needs an <code>aria-label</code> and a hit area of at least 24px.</li>
        </ul>
      </div>
    );
  },
};

const THEME_ROLES: { label: string; varName: string }[] = [
  { label: "Focus ring", varName: "--ds-color-focus-ring" },
  { label: "Emphasis text", varName: "--ds-color-emphasis" },
  { label: "Secondary", varName: "--ds-color-secondary" },
  { label: "Accent", varName: "--ds-color-accent" },
  { label: "Accent surface", varName: "--ds-color-surface-accent" },
  { label: "Page background", varName: "--ds-color-bg" },
  { label: "Text", varName: "--ds-color-text" },
  { label: "Border", varName: "--ds-color-border" },
  { label: "Success", varName: "--ds-feedback-success-solid" },
  { label: "Warning", varName: "--ds-feedback-warning-solid" },
  { label: "Danger", varName: "--ds-feedback-danger-solid" },
  { label: "Info", varName: "--ds-feedback-info-solid" },
];

/* Responsive and adaptive (30 Nov): breakpoints, what scales, and what changes layout. Every story is checked at phone,
   tablet and desktop (toolbar → Viewport). */
const BPS: [string, string, string][] = [["Phone", "< 640px", "One column. 16px gutter. Cards pad 20px. Tables become stacked rows. Drawers fill the screen."], ["sm", "≥ 640px", "24px gutter. Row meta (number, dates) shows beside the title."], ["md", "≥ 768px", "Section gap 32px. Tables show as tables. Two-column forms."], ["lg", "≥ 1024px", "32px gutter. Side navigation and drawers sit beside the page."], ["xl", "≥ 1280px", "Content stops growing at its max width and centres."]];
const RULES: [string, string, string][] = [["Row item", "Title · meta, amount, status, action on one line", "Title and meta, then amount and status, then the action as a full-width button"], ["Data table", "Columns", "Each row becomes a card: name and status on top, label · value lines below"], ["Tabs", "All tabs in one row", "The row scrolls sideways; the active tab stays in view"], ["Drawer / sheet", "576px panel on the right", "Full screen, slides up"], ["Dialog", "Centred, 440–560px", "Bottom sheet, buttons stacked full width"], ["Stat tiles", "Up to 4 in a row", "2 in a row, then 1"], ["Form", "Two columns where fields pair", "One column; the primary button full width at the bottom"]];
export const Responsive: Story = {
  name: "Responsive & adaptive",
  render: () => {
    const th: React.CSSProperties = { textAlign: "left", fontFamily: "var(--ds-font-mono)", fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", padding: "8px 12px", borderBottom: "1px solid var(--ds-color-border)" };
    const td: React.CSSProperties = { fontSize: 13, padding: "10px 12px", borderBottom: "1px solid var(--ds-color-border)", verticalAlign: "top" };
    return (
      <div style={wrap}>
        <PageHeader category="Foundations" title="Responsive & adaptive" lead={<><b>Responsive</b>: spacing and type scale with the screen. <b>Adaptive</b>: below a breakpoint a component changes its layout, not just its size. Every component, pattern and screen is checked at phone (390px), tablet (768px) and desktop (1280px).</>} meta="--ds-bp-* · --ds-page-gutter · --ds-section-gap · --ds-card-pad · Toolbar → Viewport" />
        <h3 style={eyebrow}>Breakpoints</h3>
        <div style={{ overflowX: "auto" }}><table style={{ borderCollapse: "collapse", width: "100%", minWidth: 520 }}>
          <thead><tr><th style={th}>Name</th><th style={th}>Width</th><th style={th}>What changes</th></tr></thead>
          <tbody>{BPS.map(([n, w, c]) => <tr key={n}><td style={{ ...td, fontWeight: 600 }}>{n}</td><td style={{ ...td, ...mono }}>{w}</td><td style={td}>{c}</td></tr>)}</tbody>
        </table></div>
        <h3 style={eyebrow}>Tokens that scale — live at this width</h3>
        <div style={grid(180)}>
          {[["--ds-page-gutter", "16 → 24 → 32"], ["--ds-section-gap", "24 → 32"], ["--ds-card-pad", "20 → 24"]].map(([v, steps]) => (
            <div key={v} style={{ ...card, padding: 12 }}>
              <div style={{ height: 12, width: `var(${v})`, background: "var(--ds-color-primary)", borderRadius: 3 }} />
              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8 }}>{v}</div>
              <div style={mono}>{steps}px</div>
            </div>
          ))}
        </div>
        <h3 style={eyebrow}>Adaptive rules — what changes on a phone</h3>
        <div style={{ overflowX: "auto" }}><table style={{ borderCollapse: "collapse", width: "100%", minWidth: 560 }}>
          <thead><tr><th style={th}>Component</th><th style={th}>Tablet and desktop</th><th style={th}>Phone</th></tr></thead>
          <tbody>{RULES.map(([n, d, m]) => <tr key={n}><td style={{ ...td, fontWeight: 600 }}>{n}</td><td style={td}>{d}</td><td style={td}>{m}</td></tr>)}</tbody>
        </table></div>
      </div>
    );
  },
};

export const Themes: Story = {
  render: () => (
    <div style={wrap}>
      <PageHeader
        category="Foundations"
        title="Themes"
        lead={<>One component set, two brand identities. Components consume <b>semantic tokens</b> (<code>--ds-*</code>) only — so switching <b>Theme</b> in the toolbar re-skins the entire system with no component changes. <b>First Launch</b> is the launch look (default); <b>Fronted Brand</b> is the real identity we align toward.</>}
        meta={`Toolbar → Theme · or scope any subtree with data-theme="interim" / "fronted"`}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
        {([["interim", "First Launch"], ["fronted", "Fronted Brand"]] as const).map(([t, label]) => (
          <div key={t} data-theme={t} className="rounded-2xl border border-border overflow-hidden bg-background">
            <div className="px-5 py-3 border-b border-border flex items-center justify-between bg-muted/40">
              <span className="text-sm font-semibold text-foreground">{label}</span>
              <span style={mono}>data-theme="{t}"</span>
            </div>
            <div className="p-5 space-y-4">
              {/* buttons — brand-driven */}
              <div className="flex flex-wrap gap-2 items-center">
                <button className="h-9 px-4 rounded-md bg-gradient-primary text-primary-foreground text-sm font-medium">Primary</button>
                <button className="h-9 px-4 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors">Outline</button>
                <button className="h-9 px-3 rounded-md text-sm font-medium text-emphasis">Link</button>
              </div>
              {/* badges — brand tint + accent (swap) then status (fixed) */}
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-emphasis border border-primary/20">Info</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">Accent</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent-green-fill/20 text-accent-green-text border border-accent-green-outline/30">Active</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent-amber-fill/30 text-accent-amber-text border border-accent-amber-outline/30">Pending</span>
              </div>
              {/* input + focus ring */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-foreground/75 block">Email</span>
                <div className="h-10 rounded-md border border-input bg-background px-3 flex items-center text-sm text-muted-foreground">you@company.com</div>
              </div>
              {/* card */}
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">Payout summary</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-emphasis">Ready</span>
                </div>
                <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Net total</span><span className="font-medium text-foreground tabular-nums">NOK 50,900</span></div>
              </div>
              <button className="h-9 px-4 rounded-md border border-border bg-background text-sm text-foreground ring-2 ring-ring ring-offset-2 ring-offset-background">Focus ring</button>
            </div>
          </div>
        ))}
      </div>
      <p style={{ ...mono, marginTop: 14 }}>Brand elements swap (primary, gradient, accent, link/emphasis text, focus ring). Status colours (Active / Pending) stay fixed by design — semantics don't rebrand.</p>
    </div>
  ),
};

