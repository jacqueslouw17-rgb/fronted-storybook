import * as React from "react";
import thread from "./data/golden-thread.json";
import { CodeNotes, Gallery, Showcase, UsedOn } from "./_show";

/**
 * Shared documentation primitives for the Fronted design system.
 * One page system so every story reads as one polished, consistent document:
 *   <PageHeader category="Components" title="Button" lead="…" meta="…" />
 *   <Section title="Variants" sub="…"> … </Section>
 *   <DocTable head={["Variant","Example","Classes"]} rows={[[label, example, classes], …]} />
 */

/* ---- page shell ---------------------------------------------------------- */
export const wrap: React.CSSProperties = { fontFamily: "var(--ds-font-body)", color: "var(--ds-color-text)", maxWidth: 1120, margin: "0 auto", padding: "24px 8px 80px" };

/* Section eyebrow — used as <h3 style={eyebrow}> across stories. Matches <Section/>. */
export const eyebrow: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", margin: "40px 0 12px", fontWeight: 600 };
export const note: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 11, lineHeight: 1.6, color: "var(--ds-color-text-muted)" };
export const cluster: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" };

/** Soft caption — the calmer, non-mono meta line (replaces the technical mono look). */
export const caption: React.CSSProperties = { fontSize: 12.5, lineHeight: 1.6, color: "var(--ds-color-text-muted)" };

export type Status = "Stable" | "Beta" | "Deprecated" | "Internal";

/** Maturity, as quiet text in the eyebrow (30 Nov: the screen pages' look, no pills in the header) */
export function StatusChip({ status }: { status: Status }) {
  const fg = status === "Deprecated" ? "var(--ds-feedback-danger-fg)" : status === "Beta" ? "var(--ds-feedback-info-fg)" : "var(--ds-color-text-muted)";
  return <span style={{ color: fg }}>{status}</span>;
}

/** Kept for pages that still call it; the header says Responsive itself */
export function ResponsiveChip() { return <span>Responsive</span>; }

/* ---- where it's used: the golden thread, as the canvas and the screen pages show it ------------------------------ */
type GT = { components: Record<string, { key: string; name: string; kind: string; stories: { story: string; id: string | null }[]; tokens: string[]; screens: string[] }>; screens: Record<string, { id: string; name: string; role: string }> };
const GTD = thread as unknown as GT;
const storyNow = () => { try { return new URLSearchParams(window.location.search).get("id") || ""; } catch { return ""; } };
const screenStoryOf = (s: { id: string; role: string }) => `design-system-screen-${s.role.toLowerCase().replace(/[^a-z]+/g, "-")}--${s.id.toLowerCase()}`;
/* Used on (30 Nov, show don't tell): the screens this component is on, as thumbnails that open the screen's page; the
   tokens it uses fold away under them */
function Facts() {
  const id = storyNow();
  const c = Object.values(GTD.components || {}).find((x) => x.stories.some((st) => st.story === id));
  if (!c) return null;
  const scr = c.screens.filter((s) => GTD.screens[s]);
  return (
    <section style={{ marginTop: 32 }} aria-label="Used on">
      <h2 style={sectionLabel}>Used on · {scr.length} {scr.length === 1 ? "screen" : "screens"}</h2>
      {scr.length ? <UsedOn ids={scr} /> : <p style={{ ...caption, margin: 0 }}>Not on a captured screen yet.</p>}
      {c.tokens.length > 0 && <CodeNotes label="Tokens" items={c.tokens.map((t) => [t.replace(/^--ds-/, ""), t])} />}
    </section>
  );
}
const sectionLabel: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", fontWeight: 600, margin: "0 0 12px" };

/* A lead or sub-line says one thing: two lines at most; a click opens the rest */
function Clamp({ children, style, lines = 2 }: { children: React.ReactNode; style: React.CSSProperties; lines?: number }) {
  const [open, setOpen] = React.useState(false);
  return <p onClick={() => setOpen(!open)} title={open ? undefined : "Show all"} style={{ ...style, cursor: "pointer", ...(open ? {} : { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }) }}>{children}</p>;
}

/** Page header — the consistent top-of-page chrome for every story. */
export function PageHeader({ category, title, lead, meta, status, hero, phoneStory }: { category: string; title: React.ReactNode; lead?: React.ReactNode; meta?: React.ReactNode; status?: Status;
  /** The live component, large: the first thing on the page, with both brands and the phone under it */
  hero?: React.ReactNode; phoneStory?: string | false }) {
  return (
    <header style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", font: "500 12px/1 var(--ds-font-mono)", color: "var(--ds-color-text-muted)" }}>
        <span>{category}</span>{status && <><span>·</span><StatusChip status={status} /></>}<span>·</span><span>Responsive</span>
      </div>
      <h1 style={{ fontFamily: "var(--ds-font-heading, var(--ds-font-body))", fontSize: 28, lineHeight: 1.2, fontWeight: 600, color: "var(--ds-color-heading)", margin: "10px 0 0" }}>{title}</h1>
      {lead && <Clamp style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ds-color-text-muted)", maxWidth: 720, margin: "6px 0 0" }}>{lead}</Clamp>}
      {meta && <div style={{ ...caption, marginTop: 10 }}>{meta}</div>}
      {hero && <Showcase phoneStory={phoneStory}>{hero}</Showcase>}
      <Facts />
    </header>
  );
}

/** A titled section with an optional sub-line and consistent rhythm. */
export function Section({ title, sub, children, tight }: { title: string; sub?: React.ReactNode; children: React.ReactNode; tight?: boolean }) {
  return (
    <section style={{ marginTop: tight ? 28 : 40 }}>
      <div style={{ marginBottom: 12 }}>
        <h2 style={{ fontFamily: "var(--ds-font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", fontWeight: 600, margin: 0 }}>{title}</h2>
        {sub && <Clamp lines={1} style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ds-color-text-muted)", maxWidth: 720, margin: "6px 0 0" }}>{sub}</Clamp>}
      </div>
      {children}
    </section>
  );
}

/* ---- doc table ----------------------------------------------------------- */
const th: React.CSSProperties = { textAlign: "left", padding: "10px 16px", fontFamily: "var(--ds-font-mono)", fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ds-color-text-muted)", borderBottom: "1px solid var(--ds-color-border)" };
const td: React.CSSProperties = { padding: "14px 16px", verticalAlign: "middle" };

/** Injected once — row hover + last-row border removal (can't be done with inline styles). */
const DOC_CSS = `
.ds-doctable { width: 100%; border-collapse: collapse; }
.ds-doctable tbody tr { transition: background-color .12s ease; }
.ds-doctable tbody tr:hover { background: var(--ds-color-surface-sunken); }
.ds-doctable tbody tr:last-child td { border-bottom: 0; }
.ds-doctable td { border-bottom: 1px solid var(--ds-color-border); }
`;

/* a cell that is a live thing (an element), not words */
const isLive = (n: React.ReactNode) => React.isValidElement(n) || (Array.isArray(n) && n.some((x) => React.isValidElement(x)));

/** States and variants. When the second column holds the live component (most pages), it shows as a gallery of tiles
 *  with a short caption each, and the third column folds into Code notes; words-only tables stay tables.
 *  `as` forces one or the other. */
export function DocTable({ head, rows, w0 = 160, wLast = 320, as }: { head: string[]; rows: Array<[React.ReactNode, React.ReactNode, React.ReactNode]>; w0?: number; wLast?: number; as?: "table" | "gallery" }) {
  const gallery = as ? as === "gallery" : rows.length > 0 && rows.filter((r) => isLive(r[1])).length >= Math.ceil(rows.length / 2);
  if (gallery) return <Gallery items={rows.map((r) => ({ caption: r[0], node: r[1], note: r[2] }))} />;
  return (
    <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: 14, background: "var(--ds-color-surface)", overflowX: "auto" }}>
      <style>{DOC_CSS}</style>
      <table className="ds-doctable">
        <thead><tr>{head.map((h, i) => <th key={i} style={{ ...th, width: i === 0 ? w0 : i === head.length - 1 ? wLast : "auto" }}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={{ ...td, fontSize: 13, fontWeight: 600, color: "var(--ds-color-heading)", whiteSpace: "nowrap" }}>{r[0]}</td>
              <td style={td}>{r[1]}</td>
              <td style={{ ...td, ...note, wordBreak: "break-word" }}>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---- guidance: Do / Don't, plain lists in the screen pages' look ------------------------------------------------ */
function GuideCard({ kind, items }: { kind: "do" | "dont"; items: React.ReactNode[] }) {
  const isDo = kind === "do";
  return (
    <div style={{ flex: 1, minWidth: 260, border: "1px solid var(--ds-color-border)", borderRadius: 14, background: "var(--ds-color-surface)", padding: "4px 16px 8px" }}>
      <div style={{ font: "600 10.5px/1 var(--ds-font-mono)", textTransform: "uppercase", letterSpacing: ".06em", color: isDo ? "var(--ds-tone-green-text)" : "var(--ds-feedback-danger-fg)", margin: "14px 0 6px" }}>{isDo ? "Do" : "Don't"}</div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {items.map((it, i) => (
          <li key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderTop: i ? "1px solid var(--ds-color-border)" : 0, fontSize: 13.5, lineHeight: 1.5, color: "var(--ds-color-text)" }}>
            <span aria-hidden="true" style={{ color: isDo ? "var(--ds-tone-green-text)" : "var(--ds-feedback-danger-fg)", flex: "none" }}>{isDo ? "✓" : "✕"}</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Do / Don't guidance — the judgment layer beside every component. */
export function Guidelines({ dos, donts }: { dos: React.ReactNode[]; donts: React.ReactNode[] }) {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "stretch" }}>
      <GuideCard kind="do" items={dos} />
      <GuideCard kind="dont" items={donts} />
    </div>
  );
}

/** A styled keycap. */
export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd style={{ display: "inline-block", fontFamily: "var(--ds-font-mono)", fontSize: 11, lineHeight: 1.4, padding: "2px 7px", borderRadius: 6, border: "1px solid var(--ds-color-border-strong)", background: "var(--ds-color-surface)", color: "var(--ds-color-text)", boxShadow: "0 1px 0 0 var(--ds-color-border-strong)", whiteSpace: "nowrap" }}>{children}</kbd>
  );
}

/** Keyboard-interaction table — one of the accessibility staples per component. */
export function KeyboardTable({ rows }: { rows: Array<[React.ReactNode, React.ReactNode]> }) {
  return (
    <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: 14, background: "var(--ds-color-surface)", overflowX: "auto" }}>
      <style>{DOC_CSS}</style>
      <table className="ds-doctable">
        <thead><tr><th style={{ ...th, width: 200 }}>Key</th><th style={th}>Action</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={{ ...td, whiteSpace: "nowrap" }}>{r[0]}</td>
              <td style={{ ...td, fontSize: 13.5, color: "var(--ds-color-text)" }}>{r[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
