import * as React from "react";

/* Show, don't tell (30 Nov): the visual parts every Storybook page builds from, on the screen pages' look.
   Showcase  the live component large, then the two brands side by side and the real Phone story in a phone frame
   Gallery   tiles: each the live component in one state with a 2–4 word caption (DocTable turns into this)
   Anatomy   numbered dots on the live component and a short legend
   DoDont    the right one and the wrong one, rendered side by side, one line each
   CodeNotes technical notes, folded away
   Tokens only (--ds-*), works in both themes and at 375px; hover lift honours prefers-reduced-motion. */

export const SHOW_CSS = `
.sw-stage{position:relative;border:1px solid var(--ds-color-border);border-radius:16px;background:var(--ds-color-surface-sunken);
  background-image:radial-gradient(color-mix(in srgb,var(--ds-color-border) 90%,transparent) 1px,transparent 1px);background-size:16px 16px;
  display:flex;align-items:center;justify-content:center;padding:32px 24px;min-height:160px;overflow:auto}
.sw-stage>.sw-in{width:100%;max-width:820px;display:grid;justify-items:center;gap:12px}
.sw-under{display:grid;grid-template-columns:repeat(2,minmax(0,1fr)) 236px;gap:12px;margin-top:12px}
.sw-under.no-phone{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:900px){.sw-under{grid-template-columns:1fr 1fr}.sw-under>.sw-phone{grid-column:1/-1;justify-self:center}}
@media (max-width:560px){.sw-under{grid-template-columns:1fr}}
.sw-brand{border:1px solid var(--ds-color-border);border-radius:14px;overflow:hidden;background:var(--ds-color-surface);display:flex;flex-direction:column}
.sw-brand>.sw-cap{order:2}
.sw-brand>.sw-mini{flex:1;background:var(--ds-color-bg);display:flex;align-items:center;padding:20px 16px;min-height:120px;overflow:hidden}
.sw-cap{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-top:1px solid var(--ds-color-border);font:600 12.5px/1.3 var(--ds-font-body);color:var(--ds-color-heading);background:var(--ds-color-surface)}
.sw-cap span{font:500 11px/1 var(--ds-font-mono);color:var(--ds-color-text-muted)}
.sw-phone{width:236px;border:1px solid var(--ds-color-border);border-radius:14px;background:var(--ds-color-surface);overflow:hidden;display:flex;flex-direction:column}
.sw-phone .sw-device{margin:12px auto;width:208px;height:300px;border:6px solid var(--ds-color-heading);border-radius:28px;overflow:hidden;background:var(--ds-color-bg);position:relative}
.sw-phone iframe{border:0;width:390px;height:570px;transform:scale(.5026);transform-origin:0 0;position:absolute;left:0;top:0;transition:opacity .16s ease}
.sw-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.sw-tile{border:1px solid var(--ds-color-border);border-radius:14px;background:var(--ds-color-surface);overflow:hidden;display:flex;flex-direction:column;
  transition:transform .16s ease,border-color .16s ease}
.sw-tile:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ds-color-heading) 30%,var(--ds-color-border))}
.sw-tile>.sw-mini{flex:1;display:grid;place-items:center;padding:24px 18px;min-height:128px;background:var(--ds-color-bg);overflow:auto}
.sw-tile>.sw-mini>div{width:max-content;max-width:100%;display:grid;justify-items:center;gap:8px}
.sw-tile[style*="1 / -1"]>.sw-mini{min-height:0;padding:20px 18px}
.sw-tile[style*="1 / -1"]>.sw-mini>div{width:100%;max-width:820px;justify-items:stretch}
.sw-code{margin-top:10px}
.sw-code>summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;gap:6px;font:500 12px/1 var(--ds-font-mono);color:var(--ds-color-text-muted);padding:6px 0}
.sw-code>summary::-webkit-details-marker{display:none}
.sw-code>summary:before{content:"›";display:inline-block;transition:transform .16s ease}
.sw-code[open]>summary:before{transform:rotate(90deg)}
.sw-code>summary:hover{color:var(--ds-color-heading)}
.sw-code dl{margin:6px 0 0;border:1px solid var(--ds-color-border);border-radius:12px;background:var(--ds-color-surface);overflow:hidden}
.sw-code dl>div{display:grid;grid-template-columns:minmax(120px,200px) 1fr;gap:12px;padding:9px 14px;border-top:1px solid var(--ds-color-border)}
.sw-code dl>div:first-child{border-top:0}
.sw-code dt{font:600 12.5px/1.4 var(--ds-font-body);color:var(--ds-color-heading)}
.sw-code dd{margin:0;font:500 11.5px/1.55 var(--ds-font-mono);color:var(--ds-color-text-muted);word-break:break-word}
@media (max-width:560px){.sw-code dl>div{grid-template-columns:1fr;gap:2px}}
.sw-anat{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:16px;align-items:center}
@media (max-width:820px){.sw-anat{grid-template-columns:1fr}}
.sw-anat-box{position:relative;justify-self:center;width:100%}
.sw-dot{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:999px;background:var(--ds-color-heading);color:var(--ds-color-bg);
  font:600 11px/22px var(--ds-font-mono);text-align:center;box-shadow:0 0 0 3px var(--ds-color-bg);pointer-events:none}
.sw-dot.up{top:-20px}
.sw-dot.up:after{content:"";position:absolute;left:50%;top:22px;width:1px;height:9px;background:var(--ds-color-heading);opacity:.5}
.sw-anat-box.has-up{margin-top:26px}
.sw-legend{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.sw-legend li{display:flex;gap:10px;align-items:baseline;font:500 13px/1.45 var(--ds-font-body);color:var(--ds-color-text)}
.sw-legend li b{flex:none;width:20px;height:20px;border-radius:999px;background:var(--ds-color-surface-sunken);color:var(--ds-color-heading);font:600 11px/20px var(--ds-font-mono);text-align:center}
.sw-dd{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media (max-width:640px){.sw-dd{grid-template-columns:1fr}}
.sw-dd .sw-tile{border-top-width:3px}
.sw-dd .sw-do{border-top-color:var(--ds-tone-green-text)}
.sw-dd .sw-dont{border-top-color:var(--ds-feedback-danger-fg)}
.sw-dd .sw-cap b{display:flex;gap:6px;align-items:baseline}
.sw-dd .sw-do .sw-cap b i{color:var(--ds-tone-green-text);font-style:normal}
.sw-dd .sw-dont .sw-cap b i{color:var(--ds-feedback-danger-fg);font-style:normal}
.sw-dd .sw-cap{font-weight:500}
.sw-used{display:flex;gap:12px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x proximity}
.sw-shot{flex:none;width:220px;scroll-snap-align:start;text-decoration:none;border:1px solid var(--ds-color-border);border-radius:12px;overflow:hidden;background:var(--ds-color-surface);
  transition:transform .16s ease,border-color .16s ease}
.sw-shot:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ds-color-heading) 30%,var(--ds-color-border))}
.sw-shot .i{aspect-ratio:16/10;background:var(--ds-color-surface-sunken);overflow:hidden}
.sw-shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.sw-shot .t{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;font:600 12.5px/1.3 var(--ds-font-body);color:var(--ds-color-heading)}
.sw-shot .t span{flex:none;font:500 11px/1.3 var(--ds-font-mono);color:var(--ds-color-text-muted)}
.sw-tile:focus-visible,.sw-shot:focus-visible,.sw-code>summary:focus-visible{outline:2px solid var(--ds-color-focus-ring);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.sw-tile,.sw-shot,.sw-code>summary:before{transition:none}.sw-tile:hover,.sw-shot:hover{transform:none}}
`;
export const ShowStyle = () => <style>{SHOW_CSS}</style>;

const storyNow = () => { try { return new URLSearchParams(window.location.search).get("id") || ""; } catch { return ""; } };

/* the story's own Phone story, if it has one: <component>--phone */
function usePhoneStory(explicit?: string | false) {
  const [id, setId] = React.useState<string | null>(explicit || null);
  React.useEffect(() => {
    if (explicit !== undefined) return;
    const want = storyNow().replace(/--.*$/, "--phone");
    if (!want.endsWith("--phone")) return;
    fetch("index.json").then((r) => r.json()).then((d) => { if (d && d.entries && d.entries[want]) setId(want); }).catch(() => {});
  }, [explicit]);
  return explicit === false ? null : id;
}

/** The hero: the live component large; under it the two brands side by side and the real Phone story (390px) */
export function Showcase({ children, brands = true, phoneStory }: { children: React.ReactNode; brands?: boolean; phoneStory?: string | false }) {
  const phone = usePhoneStory(phoneStory);
  return (
    <section style={{ marginTop: 24 }} aria-label="Live">
      <ShowStyle />
      <div className="sw-stage"><div className="sw-in">{children}</div></div>
      {(brands || phone) && (
        <div className={"sw-under" + (phone ? "" : " no-phone")}>
          {brands && ([["fronted", "Fronted"], ["interim", "First Launch"]] as const).map(([t, n]) => (
            <div key={t} className="sw-brand">
              <FitMini theme={t}>{children}</FitMini>
              <div className="sw-cap">{n}<span>data-theme="{t}"</span></div>
            </div>
          ))}
          {phone && (
            <div className="sw-phone">
              <PhoneFrame id={phone}>{children}</PhoneFrame>
              <div className="sw-cap">Phone<span>390</span></div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

/* Fits a render into the width it has: measured at its natural width, scaled down with a transform from the top left,
   centred, and the box takes the scaled height, so nothing is clipped. Re-measures when the box or the content resizes. */
export function FitBox({ children, max = 1, pad = 0 }: { children: React.ReactNode; max?: number; pad?: number }) {
  const box = React.useRef<HTMLDivElement>(null), inner = React.useRef<HTMLDivElement>(null);
  const [f, setF] = React.useState<{ z: number; w: number; h: number } | null>(null);
  React.useLayoutEffect(() => {
    const fit = () => {
      const b = box.current, i = inner.current; if (!b || !i) return;
      const w = i.offsetWidth, h = i.offsetHeight, room = b.clientWidth - pad * 2;
      if (!w || !room) return;
      const z = Math.min(max, room / w);
      setF((o) => (o && Math.abs(o.z - z) < 0.002 && o.w === w && o.h === h ? o : { z, w, h }));
    };
    fit();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    if (ro) { box.current && ro.observe(box.current); inner.current && ro.observe(inner.current); }
    const t = window.setTimeout(fit, 400);
    return () => { ro && ro.disconnect(); window.clearTimeout(t); };
  }, [max, pad]);
  const z = f ? f.z : 1;
  return (
    <div ref={box} style={{ width: "100%", height: f ? f.h * z : undefined, position: "relative", overflow: "hidden" }}>
      <div ref={inner} style={{ width: "max-content", position: f ? "absolute" : "relative", top: 0, left: f ? Math.max(0, (box.current ? box.current.clientWidth : 0) - f.w * z) / 2 : 0,
        transform: `scale(${z})`, transformOrigin: "top left", display: "grid", justifyItems: "center", gap: 8 }}>{children}</div>
    </div>
  );
}

/* a brand preview: the hero in that brand, fitted to the tile */
function FitMini({ theme, children }: { theme: string; children: React.ReactNode }) {
  return <div className="sw-mini" data-theme={theme}><FitBox>{children}</FitBox></div>;
}

/* the real Phone story at 390px in a phone frame; until it has rendered, the hero fitted in its place */
function PhoneFrame({ id, children }: { id: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    let n = 0; const t = window.setInterval(() => {
      n++; try { const r = ref.current && ref.current.contentDocument && ref.current.contentDocument.querySelector("#storybook-root"); if (r && r.childElementCount) { setReady(true); window.clearInterval(t); } } catch { /* other origin */ }
      if (n > 60) window.clearInterval(t);
    }, 250);
    return () => window.clearInterval(t);
  }, [id]);
  return (
    <div className="sw-device">
      {!ready && <div style={{ position: "absolute", inset: 0, padding: 10, background: "var(--ds-color-bg)" }}><FitBox>{children}</FitBox></div>}
      <iframe ref={ref} title="On a phone" src={`iframe.html?id=${id}&viewMode=story`} style={{ opacity: ready ? 1 : 0, background: "var(--ds-color-bg)" }} />
    </div>
  );
}

/** Tiles: the live thing in each state, a short caption under it; notes fold into Code notes */
export function Gallery({ items, notes }: { items: { caption: React.ReactNode; node: React.ReactNode; note?: React.ReactNode }[]; notes?: boolean }) {
  const withNotes = items.filter((x) => x.note !== undefined && x.note !== null && x.note !== "");
  return (
    <>
      <ShowStyle />
      <div className="sw-gal">
        {items.map((x, i) => <Tile key={i} caption={x.caption}>{x.node}</Tile>)}
      </div>
      {notes !== false && withNotes.length > 0 && <CodeNotes items={withNotes.map((x) => [x.caption, x.note])} />}
    </>
  );
}

/* a tile spans the whole row when what it shows is wider than one column (a list row, a table, a panel) */
function Tile({ caption, children }: { caption: React.ReactNode; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [wide, setWide] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el || wide) return;
    const check = () => { const inner = el.firstElementChild as HTMLElement | null; if (inner && inner.scrollWidth > el.clientWidth - 30) setWide(true); };
    check(); const t = window.setTimeout(check, 300); return () => window.clearTimeout(t);
  }, [wide]);
  return (
    <figure className="sw-tile" style={{ margin: 0, gridColumn: wide ? "1 / -1" : undefined }}>
      <div className="sw-mini" ref={ref}><div>{children}</div></div>
      <figcaption className="sw-cap">{caption}</figcaption>
    </figure>
  );
}

/** Technical notes, folded away */
export function CodeNotes({ items, label = "Code notes" }: { items: [React.ReactNode, React.ReactNode][]; label?: string }) {
  return (
    <details className="sw-code">
      <summary>{label} · {items.length}</summary>
      <dl>{items.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </details>
  );
}

/** Numbered dots on the live component (x, y in % of its box) and the legend beside it */
export function Anatomy({ children, points }: { children: React.ReactNode; points: [number, number, React.ReactNode][] }) {
  return (
    <>
      <ShowStyle />
      <div className="sw-stage" style={{ placeItems: "stretch", padding: 28 }}>
        <div className="sw-anat">
          <div className={"sw-anat-box" + (points.some(([, y]) => y < 0) ? " has-up" : "")}>
            {children}
            {points.map(([x, y], i) => <span key={i} className={"sw-dot" + (y < 0 ? " up" : "")} style={{ left: x + "%", top: y < 0 ? undefined : y + "%" }} aria-hidden="true">{i + 1}</span>)}
          </div>
          <ol className="sw-legend">{points.map(([, , t], i) => <li key={i}><b>{i + 1}</b><span>{t}</span></li>)}</ol>
        </div>
      </div>
    </>
  );
}

/** The right one and the wrong one, rendered, one line each */
export function DoDont({ pairs }: { pairs: { do: React.ReactNode; doText: React.ReactNode; dont: React.ReactNode; dontText: React.ReactNode }[] }) {
  return (
    <>
      <ShowStyle />
      <div style={{ display: "grid", gap: 14 }}>
        {pairs.map((p, i) => (
          <div key={i} className="sw-dd">
            <figure className="sw-tile sw-do" style={{ margin: 0 }}><div className="sw-mini"><div>{p.do}</div></div><figcaption className="sw-cap"><b><i>✓</i>{p.doText}</b></figcaption></figure>
            <figure className="sw-tile sw-dont" style={{ margin: 0 }}><div className="sw-mini"><div>{p.dont}</div></div><figcaption className="sw-cap"><b><i>✕</i>{p.dontText}</b></figcaption></figure>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---- Used on: screen thumbnails from Storybook's own screen data (loaded only when a page shows them) ------------ */
type ScreenThumb = { id: string; role: string; name: string; img: string | null };
let THUMBS: Promise<Record<string, ScreenThumb>> | null = null;
const loadThumbs = () => (THUMBS = THUMBS || import("./data/screens-flows.json").then((m) => {
  const d = (m as unknown as { default: { screens: { id: string; role: string; name: string; states: { img: string | null }[] }[] } }).default;
  return Object.fromEntries(d.screens.map((s) => [s.id, { id: s.id, role: s.role, name: s.name, img: (s.states.find((x) => x.img) || { img: null }).img }]));
}));
const screenStory = (s: { id: string; role: string }) => `design-system-screen-${s.role.toLowerCase().replace(/[^a-z]+/g, "-")}--${s.id.toLowerCase()}`;

export function UsedOn({ ids }: { ids: string[] }) {
  const [t, setT] = React.useState<Record<string, ScreenThumb> | null>(null);
  React.useEffect(() => { let on = true; loadThumbs().then((x) => on && setT(x)); return () => { on = false; }; }, []);
  if (!t) return null;
  const list = ids.map((i) => t[i]).filter(Boolean);
  if (!list.length) return null;
  return (
    <>
      <ShowStyle />
      <div className="sw-used">
        {list.map((s) => (
          <a key={s.id} className="sw-shot" href={`?path=/story/${screenStory(s)}`} target="_top">
            <div className="i">{s.img && <img src={s.img} alt={s.name} loading="lazy" />}</div>
            <div className="t">{s.name}<span>{s.id}</span></div>
          </a>
        ))}
      </div>
    </>
  );
}
