import * as React from "react";
import data from "./data/screens-flows.json";
import thread from "./data/golden-thread.json";
import "./tokens.css";
import "./typography.css";

/* Screens and Flows (30 Nov, redesigned): the layers after Patterns, laid out like the flow canvas.
   A screen: its states in a viewer on the left, the canvas's Spec on the right (Rules · Deferred · Components · Used in).
   Rules are the canvas's own (Jira tickets' rules and acceptance criteria, then canvas rules no ticket covers), grouped
   by ticket; picking a state brings the rules on that state to the top.
   A flow: its steps in order, each with its screen, then its subflows and edge cases, folded.
   Data: src/data/screens-flows.json (scripts/screens-flows.mjs) and src/data/golden-thread.json. */

type Ver = { sprint?: number | null; tickets?: string[] } | null;
type State = { code: string; t: string; flow?: string; scr?: string; img: string | null; v: Ver };
type Rule = { id: string; title: string; text: string; status: "agreed" | "confirm" | "deferred" | "notInTicket"; kind: string; ticket: string; source: string; link: string; on: string[] };
type Part = { name: string; kind: string; story: string; id: string | null };
type Screen = { id: string; role: string; name: string; kind: string; page: string; canvas: string; rules?: Rule[]; parts: Part[]; states: State[] };
type Flow = { id: string; slug: string; kind: string; name: string; goal: string; canvas: string; role?: string; rules?: string[]; steps: State[]; ways?: Flow[] };
const D = data as unknown as { screens: Screen[]; flows: Flow[]; rules: Record<string, Rule> };
const G = thread as unknown as { screens: Record<string, { flows: string[]; tickets: string[] }>; tickets: Record<string, { sprint: number | null }> };

const storyHref = (id: string) => `?path=/story/${id}`;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const flowStory = (id: string) => { const f = D.flows.find((x) => x.id === id); return f ? `design-system-flow-${(f.role || "other").toLowerCase().replace(/[^a-z]+/g, "-")}--${slug(id)}` : ""; };
const screenStory = (scr: string) => { const s = D.screens.find((x) => x.id === scr); return s ? `design-system-screen-${s.role.toLowerCase().replace(/[^a-z]+/g, "-")}--${slug(scr)}` : ""; };
const cleanName = (n: string) => n.replace(/\s*\(DEV-\d+\)$/, "");
const STATUS: Record<Rule["status"], [string, string]> = { agreed: ["Agreed", "ok"], confirm: ["To confirm", "q"], notInTicket: ["Not in a ticket", "q"], deferred: ["Deferred", "df"] };
const KIND: Record<string, string> = { ac: "Acceptance criterion", rule: "Rule", decision: "Decision", changed: "Changed in a comment" };

/* one stylesheet: the canvas's Spec look on the --ds tokens; adaptive, stacks below 1024px */
const CSS = `
.sf{font-family:var(--ds-font-body);color:var(--ds-color-text);background:var(--ds-color-bg);min-height:100vh;box-sizing:border-box;padding:32px var(--ds-page-gutter,24px) 64px}
.sf *{box-sizing:border-box}
.sf-in{max-width:1320px;margin:0 auto}
.sf-eyebrow{font:500 12px/1 var(--ds-font-mono);color:var(--ds-color-text-muted);display:flex;gap:8px;flex-wrap:wrap}
.sf-h1{font:600 28px/1.2 var(--ds-font-heading,var(--ds-font-body));color:var(--ds-color-heading);margin:10px 0 6px}
.sf-lead{font-size:14px;line-height:1.5;color:var(--ds-color-text-muted);margin:0;max-width:720px}
.sf-links{display:flex;gap:16px;margin-top:10px;font-size:13px}
.sf-a{color:var(--ds-color-heading);font-weight:500;text-decoration:underline;text-decoration-color:var(--ds-color-border);text-underline-offset:3px}
.sf-a:hover{text-decoration-color:currentColor}
.sf-grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:24px;margin-top:24px;align-items:start}
@media (max-width:1023px){.sf-grid{grid-template-columns:1fr}}
.sf-view{border:1px solid var(--ds-color-border);border-radius:14px;background:var(--ds-color-surface);overflow:hidden;margin:0}
.sf-shot{aspect-ratio:16/10;background:var(--ds-color-surface-sunken);display:flex;align-items:center;justify-content:center}
.sf-shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.sf-cap{display:flex;align-items:center;gap:12px;padding:12px 14px;border-top:1px solid var(--ds-color-border)}
.sf-cap b{font:600 14px/1.3 var(--ds-font-body);color:var(--ds-color-heading)}
.sf-mono{font:500 12px/1.3 var(--ds-font-mono);color:var(--ds-color-text-muted)}
.sf-nav{margin-left:auto;display:flex;gap:6px;flex:none}
.sf-btn{all:unset;cursor:pointer;width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;color:var(--ds-color-text-muted);border:1px solid var(--ds-color-border)}
.sf-btn:hover{color:var(--ds-color-heading)}
.sf-btn:focus-visible,.sf-th:focus-visible,.sf-tab:focus-visible,.sf-rh:focus-visible,.sf-c:focus-visible,.sf-way>summary:focus-visible{outline:2px solid var(--ds-color-focus-ring);outline-offset:2px}
.sf-strip{display:flex;gap:10px;overflow-x:auto;padding:12px 2px 4px}
.sf-th{all:unset;cursor:pointer;flex:none;width:156px;display:flex;flex-direction:column;gap:5px;transition:transform .16s ease}
.sf-th:hover{transform:translateY(-2px)}
.sf-th .i{aspect-ratio:16/10;border-radius:8px;overflow:hidden;border:1px solid var(--ds-color-border);background:var(--ds-color-surface-sunken)}
.sf-th img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.sf-th[aria-current="true"] .i{border-color:var(--ds-color-heading);box-shadow:0 0 0 1px var(--ds-color-heading)}
.sf-th small{font:500 11px/1.25 var(--ds-font-mono);color:var(--ds-color-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sf-spec{position:sticky;top:16px;border:1px solid var(--ds-color-border);border-radius:14px;background:var(--ds-color-surface);overflow:hidden;display:flex;flex-direction:column;max-height:calc(100vh - 32px)}
@media (max-width:1023px){.sf-spec{position:static;max-height:none}}
.sf-tabs{display:flex;gap:3px;padding:6px;border-bottom:1px solid var(--ds-color-border)}
.sf-tab{all:unset;cursor:pointer;flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;border-radius:9px;font:500 12.5px/1 var(--ds-font-body);color:var(--ds-color-text-muted);white-space:nowrap}
.sf-tab span{font-weight:600;opacity:.6;font-variant-numeric:tabular-nums}
.sf-tab[aria-selected="true"]{background:var(--ds-color-surface-sunken);color:var(--ds-color-heading)}
.sf-tab[aria-selected="true"] span{opacity:1}
.sf-body{overflow-y:auto;padding:4px 14px 14px}
.sf-sh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:16px 0 4px;font:600 10.5px/1.3 var(--ds-font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ds-color-text-muted)}
.sf-r{border-top:1px solid var(--ds-color-border)}
.sf-sh+.sf-r{border-top:0}
.sf-rh{all:unset;cursor:pointer;display:flex;flex-direction:column;gap:6px;width:100%;padding:10px 0 9px}
.sf-rh b{font:600 13px/1.35 var(--ds-font-body);color:var(--ds-color-heading)}
.sf-st{align-self:flex-start;font:600 10px/1 var(--ds-font-body);font-style:normal;padding:4px 7px;border-radius:999px}
.sf-st.ok{color:var(--ds-tone-green-text);background:color-mix(in srgb,var(--ds-tone-green-fill) 70%,transparent)}
.sf-st.q{color:var(--ds-feedback-warning-fg);background:color-mix(in srgb,var(--ds-feedback-warning-solid) 16%,transparent)}
.sf-st.df{color:var(--ds-color-text-muted);background:var(--ds-color-surface-sunken)}
.sf-rb{padding:0 0 12px;font-size:12.8px;line-height:1.5}
.sf-rb p{margin:0;opacity:.88}
.sf-meta{margin-top:7px;font:500 11px/1.45 var(--ds-font-mono);color:var(--ds-color-text-muted)}
.sf-none{margin:14px 0 4px;font-size:12.5px;line-height:1.45;color:var(--ds-color-text-muted)}
.sf-c{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;margin:0 -10px;border-radius:9px;text-decoration:none;color:var(--ds-color-heading)}
.sf-c b{font:600 13px/1.3 var(--ds-font-body)}
.sf-c span{flex:none;font:500 11px/1 var(--ds-font-mono);color:var(--ds-color-text-muted)}
.sf-c:hover{background:var(--ds-color-surface-sunken)}
.sf-steps{display:flex;gap:16px;overflow-x:auto;padding:4px 2px 12px}
.sf-step{flex:none;width:300px;display:flex;flex-direction:column;gap:8px;margin:0;transition:transform .16s ease}
.sf-step:hover{transform:translateY(-2px)}
@media (max-width:639px){.sf-step{width:78vw}}
.sf-step .i{position:relative;aspect-ratio:16/10;border:1px solid var(--ds-color-border);border-radius:12px;overflow:hidden;background:var(--ds-color-surface-sunken)}
.sf-step .i .sf-n{position:absolute;left:8px;top:8px;margin:0;box-shadow:0 0 0 3px var(--ds-color-bg)}
.sf-step img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.sf-step b{font:600 13px/1.35 var(--ds-font-body);color:var(--ds-color-heading)}
.sf-map{align-items:flex-start}
.sf-arrow{flex:none;align-self:flex-start;margin-top:calc(300px * 10 / 32 - 8px);font:500 16px/1 var(--ds-font-body);color:var(--ds-color-text-muted)}
.sf-step.on{width:min(720px,86vw)}
.sf-step.on:hover{transform:none}
.sf-live{position:absolute;inset:0;overflow:hidden;background:var(--ds-color-surface)}
.sf-live iframe{position:absolute;left:0;top:0;width:1440px;height:900px;border:0;transform-origin:0 0;transition:opacity .2s ease}
.sf-lvs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:6px 12px;border-radius:999px;background:var(--ds-color-surface-sunken);font:500 12px/1 var(--ds-font-body);color:var(--ds-color-text-muted)}
.sf-acts{display:flex;gap:14px;margin-top:6px}
.sf-play{background:none;border:0;padding:0;cursor:pointer;font:inherit}
.sf-play[aria-pressed=true]{color:var(--ds-color-heading)}
.sf-step.on .i{aspect-ratio:1440/900}
.sf-n{display:inline-flex;width:20px;height:20px;border-radius:999px;align-items:center;justify-content:center;font:600 11px/1 var(--ds-font-mono);background:var(--ds-color-surface-sunken);color:var(--ds-color-heading);margin-right:8px;vertical-align:1px}
.sf-ways{margin-top:32px}
.sf-way{border-top:1px solid var(--ds-color-border)}
.sf-way:last-child{border-bottom:1px solid var(--ds-color-border)}
.sf-way>summary{cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;padding:14px 0}
.sf-way>summary::-webkit-details-marker{display:none}
.sf-way>summary b{font:600 14px/1.35 var(--ds-font-body);color:var(--ds-color-heading)}
.sf-way>summary:before{content:"›";color:var(--ds-color-text-muted);transition:transform .15s;display:inline-block}
.sf-way[open]>summary:before{transform:rotate(90deg)}
.sf-way .sf-steps{margin-top:0}
.sf-empty{font-size:13px;color:var(--ds-color-text-muted);padding:24px;text-align:center}
@media (prefers-reduced-motion:reduce){.sf-way>summary:before,.sf-th,.sf-step,.sf-live iframe{transition:none}.sf-th:hover,.sf-step:hover{transform:none}}
`;
const Style = () => <style>{CSS}</style>;
const Img = ({ s }: { s: State }) => (s.img ? <img src={s.img} alt={s.t || s.code} loading="lazy" /> : <div className="sf-empty">No capture yet</div>);

function RuleRow({ r, open: o0 }: { r: Rule; open?: boolean }) {
  const [open, setOpen] = React.useState(!!o0);
  const [label, tone] = STATUS[r.status];
  return (
    <div className="sf-r">
      <button type="button" className="sf-rh" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={`sf-st ${tone}`}>{label}</i>
        <b>{r.title}</b>
      </button>
      {open && (
        <div className="sf-rb">
          <p>{r.text}</p>
          <div className="sf-meta">
            {[KIND[r.kind] || "Rule", r.on.length ? "On " + r.on.join(", ") : ""].filter(Boolean).join(" · ")}
            {r.link && <> · <a className="sf-a" href={r.link} target="_blank" rel="noreferrer">{r.ticket || "Source"} ↗</a></>}
          </div>
        </div>
      )}
    </div>
  );
}

/* the state's own rules first, then the rest grouped by where they come from (ticket or canvas) */
function Rules({ rules, code }: { rules: Rule[]; code: string }) {
  if (!rules.length) return <p className="sf-none">No rules on this screen yet.</p>;
  const here = rules.filter((r) => r.on.includes(code));
  const groups = rules.filter((r) => !r.on.includes(code)).reduce<Record<string, Rule[]>>((g, r) => { (g[r.source] = g[r.source] || []).push(r); return g; }, {});
  return (
    <>
      {here.length > 0 && <><div className="sf-sh"><span>On {code}</span><span>{here.length}</span></div>{here.map((r) => <RuleRow key={r.id} r={r} />)}</>}
      {Object.entries(groups).map(([src, list]) => (
        <React.Fragment key={src}>
          <div className="sf-sh"><span>{src}</span><span>{list.length}</span></div>
          {list.map((r) => <RuleRow key={r.id} r={r} />)}
        </React.Fragment>
      ))}
    </>
  );
}

function Spec({ s, code }: { s: Screen; code: string }) {
  const rules = (s.rules || []).filter((r) => r.status !== "deferred"), later = (s.rules || []).filter((r) => r.status === "deferred");
  const g = G.screens[s.id] || { flows: [], tickets: [] };
  const flows = g.flows.map((f) => D.flows.find((x) => x.id === f)).filter(Boolean) as Flow[];
  const [tab, setTab] = React.useState(rules.length ? "rules" : "comps");
  const tabs: [string, string, number][] = [["rules", "Rules", rules.length]];
  if (later.length) tabs.push(["later", "Deferred", later.length]);
  tabs.push(["comps", "Components", s.parts.length], ["used", "Used in", flows.length + g.tickets.length]);
  return (
    <aside className="sf-spec" aria-label="Spec">
      <div className="sf-tabs" role="tablist">
        {tabs.map(([k, l, n]) => <button key={k} type="button" role="tab" className="sf-tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}<span>{n}</span></button>)}
      </div>
      <div className="sf-body" role="tabpanel">
        {tab === "rules" && <Rules rules={rules} code={code} />}
        {tab === "later" && later.map((r) => <RuleRow key={r.id} r={r} open />)}
        {tab === "comps" && (s.parts.length ? <>
          <div className="sf-sh"><span>Patterns and components</span><span>{s.parts.length}</span></div>
          {[...s.parts].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "pattern" ? -1 : 1)).map((p) => (
            <a key={p.story} className="sf-c" href={storyHref(p.story)} target="_top"><b>{p.name}</b><span>{p.id || "no ID"}</span></a>
          ))}
        </> : <p className="sf-none">No parts recorded yet. They're recorded when the screen is captured.</p>)}
        {tab === "used" && <>
          <div className="sf-sh"><span>Flows</span><span>{flows.length}</span></div>
          {flows.map((f) => <a key={f.id} className="sf-c" href={storyHref(flowStory(f.id))} target="_top"><b>{cleanName(f.name)}</b><span>{f.id}</span></a>)}
          <div className="sf-sh"><span>Tickets</span><span>{g.tickets.length}</span></div>
          {g.tickets.map((t) => <a key={t} className="sf-c" href={"https://fronted-tech.atlassian.net/browse/" + t} target="_blank" rel="noreferrer"><b>{t}</b><span>{G.tickets[t]?.sprint ? "Sprint " + G.tickets[t].sprint : ""}</span></a>)}
        </>}
      </div>
    </aside>
  );
}

export function ScreenPage({ id }: { id: string }) {
  const s = D.screens.find((x) => x.id === id);
  const [i, setI] = React.useState(0);
  if (!s) return <div className="sf"><Style />No screen {id}</div>;
  const st = s.states[i] || s.states[0];
  const go = (d: number) => setI((i + d + s.states.length) % s.states.length);
  return (
    <div className="sf"><Style />
      <div className="sf-in">
        <div className="sf-eyebrow"><span>{s.id}</span><span>·</span><span>{s.role}</span><span>·</span><span>{s.page}</span></div>
        <h1 className="sf-h1">{s.name}</h1>
        <p className="sf-lead">{s.states.length} {s.states.length === 1 ? "state" : "states"} · {s.parts.length} parts · {(s.rules || []).length} rules</p>
        <div className="sf-links"><a className="sf-a" href={s.canvas} target="_blank" rel="noreferrer">Open in Fronted Studio ↗</a></div>
        <div className="sf-grid">
          <div style={{ minWidth: 0 }}>
            <figure className="sf-view">
              <div className="sf-shot"><Img s={st} /></div>
              <figcaption className="sf-cap">
                <div style={{ minWidth: 0 }}><b>{st.t || st.code}</b><div className="sf-mono">{[st.code, st.flow, st.v?.sprint ? "Sprint " + st.v.sprint : ""].filter(Boolean).join(" · ")}</div></div>
                {s.states.length > 1 && <div className="sf-nav">
                  <button type="button" className="sf-btn" aria-label="Previous state" onClick={() => go(-1)}>‹</button>
                  <span className="sf-mono" style={{ alignSelf: "center" }}>{i + 1} / {s.states.length}</span>
                  <button type="button" className="sf-btn" aria-label="Next state" onClick={() => go(1)}>›</button>
                </div>}
              </figcaption>
            </figure>
            {s.states.length > 1 && (
              <div className="sf-strip" aria-label="States">
                {s.states.map((x, k) => (
                  <button key={x.code} type="button" className="sf-th" aria-current={k === i} onClick={() => setI(k)} title={x.t || x.code}>
                    <span className="i"><Img s={x} /></span><small>{x.code}</small>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Spec s={s} code={st.code} />
        </div>
      </div>
    </div>
  );
}

/* Journey map (10 Dec, after the Raya kit): a flow's steps in order, joined by arrows. A PFM story's steps (pfm-dev-*)
   replay exactly in the prototype (?play=PFM-<code>: its seed, page, switches and clicks), so each can Play live in place
   of its capture, as Studio's Play live; one at a time, since each replay resets the prototype's saved data. */
const PROTO = "https://fronted-prototypes.vercel.app";
/* the brand follows Storybook's Theme toolbar: Fronted Brand plays as fronted, First Launch as the prototype's current look */
const brandOf = () => (typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "interim" ? "current" : "fronted");
const playOf = (f: Flow, st: State) => (/^pfm-dev-/.test(f.slug || "") && st.img ? `${PROTO}/?play=PFM-${st.code}&brand=${brandOf()}` : "");
function LiveFrame({ url, title }: { url: string; title: string }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [ok, setOk] = React.useState(false);
  const [k, setK] = React.useState(0.2);
  React.useEffect(() => {
    const el = box.current; if (!el) return;
    const fit = () => setK(el.clientWidth / 1440);
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="sf-live">
      <iframe src={url} title={title} style={{ transform: `scale(${k})`, opacity: ok ? 1 : 0 }}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        onLoad={() => setTimeout(() => setOk(true), 900)} />
      {!ok && <span className="sf-lvs">Opening the prototype…</span>}
    </div>
  );
}
function Steps({ f }: { f: Flow }) {
  const [on, setOn] = React.useState(-1);
  return (
    <div className="sf-steps sf-map">
      {f.steps.map((st, k) => {
        const u = playOf(f, st);
        return (
          <React.Fragment key={st.code + k}>
            {k > 0 && <span className="sf-arrow" aria-hidden="true">→</span>}
            <figure className={"sf-step" + (on === k ? " on" : "")}>
              <div className="i">{on === k && u ? <LiveFrame url={u} title={st.t || st.code} /> : <Img s={st} />}<span className="sf-n">{k + 1}</span></div>
              <figcaption>
                <b>{st.t || st.code}</b>
                <div className="sf-mono" style={{ marginTop: 4 }}>{st.code}{st.scr && <> · <a className="sf-a" href={storyHref(screenStory(st.scr))} target="_top">{st.scr}</a></>}</div>
                {u && <div className="sf-acts">
                  <button type="button" className="sf-a sf-play" aria-pressed={on === k} onClick={() => setOn(on === k ? -1 : k)}>{on === k ? "Show the capture" : "Play live"}</button>
                  <a className="sf-a" href={u} target="_blank" rel="noreferrer">Open prototype ↗</a>
                </div>}
              </figcaption>
            </figure>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* a flow's Spec: its screens, the rules on them (the canvas's own) and its tickets */
function FlowSpec({ f }: { f: Flow }) {
  const all = [f, ...(f.ways || [])];
  const scrIds = [...new Set(all.flatMap((x) => x.steps.map((st) => st.scr)).filter(Boolean))] as string[];
  const screens = scrIds.map((id) => D.screens.find((s) => s.id === id)).filter(Boolean) as Screen[];
  const rules = [...new Set(all.flatMap((x) => x.rules || []))].map((id) => D.rules[id]).filter(Boolean);
  const tickets = [...new Set([...((f.name.match(/\((DEV-\d+)\)$/) || []).slice(1)), ...screens.flatMap((s) => (G.screens[s.id] || { tickets: [] }).tickets.filter((t) => rules.some((r) => r.ticket === t)))])];
  const [tab, setTab] = React.useState("screens");
  const groups = rules.reduce<Record<string, Rule[]>>((g, r) => { (g[r.source] = g[r.source] || []).push(r); return g; }, {});
  return (
    <aside className="sf-spec" aria-label="Spec">
      <div className="sf-tabs" role="tablist">
        {([["screens", "Screens", screens.length], ["rules", "Rules", rules.length], ["tickets", "Tickets", tickets.length]] as [string, string, number][]).map(([k, l, n]) =>
          <button key={k} type="button" role="tab" className="sf-tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}<span>{n}</span></button>)}
      </div>
      <div className="sf-body" role="tabpanel">
        {tab === "screens" && screens.map((s) => <a key={s.id} className="sf-c" href={storyHref(screenStory(s.id))} target="_top"><b>{s.name}</b><span>{s.id}</span></a>)}
        {tab === "rules" && (rules.length ? Object.entries(groups).map(([src, list]) => (
          <React.Fragment key={src}><div className="sf-sh"><span>{src}</span><span>{list.length}</span></div>{list.map((r) => <RuleRow key={r.id} r={r} />)}</React.Fragment>
        )) : <p className="sf-none">No rules on this flow's screens yet.</p>)}
        {tab === "tickets" && (tickets.length ? tickets.map((t) => <a key={t} className="sf-c" href={"https://fronted-tech.atlassian.net/browse/" + t} target="_blank" rel="noreferrer"><b>{t}</b><span>{G.tickets[t]?.sprint ? "Sprint " + G.tickets[t].sprint : ""}</span></a>)
          : <p className="sf-none">No ticket on this flow yet.</p>)}
      </div>
    </aside>
  );
}

const WAY: Record<string, string> = { subflow: "Subflow", edge: "Edge case", error: "Error", req: "Requirement" };
export function FlowPage({ id }: { id: string }) {
  const f = D.flows.find((x) => x.id === id);
  if (!f) return <div className="sf"><Style />No flow {id}</div>;
  const tk = (f.name.match(/\((DEV-\d+)\)$/) || [])[1];
  const ways = f.ways || [];
  return (
    <div className="sf"><Style />
      <div className="sf-in">
        <div className="sf-eyebrow"><span>{f.id}</span><span>·</span><span>{f.role || "Flow"}</span>{tk && <><span>·</span><span>{tk}</span></>}</div>
        <h1 className="sf-h1">{cleanName(f.name)}</h1>
        {f.goal && <p className="sf-lead">{f.goal}</p>}
        <div className="sf-links">
          <a className="sf-a" href={f.canvas} target="_blank" rel="noreferrer">Open in Fronted Studio ↗</a>
          {tk && <a className="sf-a" href={"https://fronted-tech.atlassian.net/browse/" + tk} target="_blank" rel="noreferrer">{tk} ↗</a>}
        </div>
        <div className="sf-grid">
        <div style={{ minWidth: 0 }}>
        <Steps f={f} />
        {ways.length > 0 && (
          <div className="sf-ways">
            <div className="sf-sh"><span>Subflows and edge cases</span><span>{ways.length}</span></div>
            {ways.map((w) => (
              <details key={w.id} className="sf-way">
                <summary><b>{cleanName(w.name)}</b><span className="sf-mono">{[w.id, WAY[w.kind] || "", w.steps.length + (w.steps.length === 1 ? " step" : " steps")].filter(Boolean).join(" · ")}</span></summary>
                {w.goal && <p className="sf-lead" style={{ marginBottom: 8 }}>{w.goal}</p>}
                <Steps f={w} />
              </details>
            ))}
          </div>
        )}
        </div>
        <FlowSpec f={f} />
        </div>
      </div>
    </div>
  );
}
