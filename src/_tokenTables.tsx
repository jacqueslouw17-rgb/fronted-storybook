import * as React from "react";

/* Token tables for the Foundations pages (30 Nov): every token in a group with its value in both brands, read live from
   tokens.css (two hidden probes, data-theme="fronted" and "interim"), so the page can never disagree with the tokens.
   Hairline rows in the screen pages' look; a value that differs between the brands is marked. */

export type TokenRow = { token: string; use?: React.ReactNode; preview?: (value: string, token: string) => React.ReactNode };

function useBrandValues(tokens: string[]) {
  const fr = React.useRef<HTMLDivElement>(null), fl = React.useRef<HTMLDivElement>(null);
  const [vals, setVals] = React.useState<Record<string, [string, string]>>({});
  React.useEffect(() => {
    if (!fr.current || !fl.current) return;
    const a = getComputedStyle(fr.current), b = getComputedStyle(fl.current);
    setVals(Object.fromEntries(tokens.map((t) => [t, [a.getPropertyValue(t).trim(), b.getPropertyValue(t).trim()]])));
  }, [tokens.join(",")]);
  const probes = <>
    <div ref={fr} data-theme="fronted" style={{ display: "none" }} />
    <div ref={fl} data-theme="interim" style={{ display: "none" }} />
  </>;
  return { vals, probes };
}

const mono: React.CSSProperties = { fontFamily: "var(--ds-font-mono)", fontSize: 12, color: "var(--ds-color-text-muted)" };
const cell: React.CSSProperties = { padding: "10px 12px", borderTop: "1px solid var(--ds-color-border)", verticalAlign: "middle" };

export function TokenTable({ rows }: { rows: TokenRow[] }) {
  const { vals, probes } = useBrandValues(rows.map((r) => r.token));
  return (
    <div style={{ border: "1px solid var(--ds-color-border)", borderRadius: 14, background: "var(--ds-color-surface)", overflowX: "auto" }}>
      {probes}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>{["Token", "Fronted", "First Launch", ""].map((h, i) => (
            <th key={i} style={{ ...mono, fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", textAlign: "left", padding: "10px 12px" }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const [a = "", b = ""] = vals[r.token] || [];
            const differs = a && b && a !== b;
            return (
              <tr key={r.token}>
                <td style={{ ...cell, whiteSpace: "nowrap" }}>
                  <div style={{ fontWeight: 600, color: "var(--ds-color-heading)" }}>{r.token.replace(/^--ds-/, "")}</div>
                  {r.use && <div style={{ ...mono, marginTop: 2 }}>{r.use}</div>}
                </td>
                <td style={{ ...cell, ...mono, color: "var(--ds-color-text)", maxWidth: 260, wordBreak: "break-word" }}>{a}</td>
                <td style={{ ...cell, ...mono, color: differs ? "var(--ds-feedback-info-fg)" : "var(--ds-color-text)", maxWidth: 260, wordBreak: "break-word" }}>{b}{differs && <span style={{ marginLeft: 6 }}>· differs</span>}</td>
                <td style={{ ...cell, width: "40%" }}>{r.preview && a ? r.preview(a, r.token) : null}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* previews */
export const bar = (v: string) => <div style={{ width: v, maxWidth: "100%", height: 12, background: "var(--ds-color-primary)", borderRadius: 2 }} />;
export const box = (_v: string, t: string) => <div style={{ width: 56, height: 32, border: "1px solid var(--ds-color-border-strong, var(--ds-color-border))", background: "var(--ds-color-surface-sunken)", borderRadius: `var(${t})` }} />;
export const shadow = (_v: string, t: string) => <div style={{ width: 96, height: 40, background: "var(--ds-color-surface)", borderRadius: 10, boxShadow: `var(${t})` }} />;
export const sample = (cls: string) => () => <span className={cls}>Pay date 28 Feb</span>;
