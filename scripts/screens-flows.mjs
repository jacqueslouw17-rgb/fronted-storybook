/* Screens and Flows (30 Nov, item 9): the last two atomic layers, after Foundations, Components and Patterns.
   Reads the flow canvas's registers (../fronted-design-system/flow-canvas: screen-register.json, flow-ids.json,
   flow-steps.json, versions.json, screen-components.json, shots.json) and writes:
     src/data/screens-flows.json   every screen ID with its states and Storybook parts; every flow ID with its steps
     src/Screens<Role>.stories.tsx one story per screen ID (SCR-…), under Screens/<role>
     src/Flows<Role>.stories.tsx   one story per main flow ID (FLW-…), its subflows and edge cases inside, under Flows/<role>
   Rerun after the canvas registers change: node scripts/screens-flows.mjs */
import fs from "node:fs";

const FC = new URL("../../fronted-design-system/flow-canvas/", import.meta.url);
const rd = (f) => JSON.parse(fs.readFileSync(new URL(f, FC), "utf8"));
const reg = rd("screen-register.json"), fids = rd("flow-ids.json"), steps = rd("flow-steps.json");
const vers = rd("versions.json").codes, parts = rd("screen-components.json").screens, shots = rd("shots.json");
const CANVAS = "https://fronted-flow-canvas.vercel.app/";

/* the Latest image of a code, in the Fronted brand where it was captured in it */
const latestImg = (code) => {
  const v = vers[code]; let img = null;
  if (v) { const l = v.versions.find((x) => x.id === v.latest) || v.versions[v.versions.length - 1]; img = l && l.img; }
  if (!img && shots["demo/" + code + ".jpg"]) img = "demo/" + code + ".jpg";
  if (!img) return null;
  const fr = img.replace(/^demo\//, "demo-fronted/");
  return CANVAS + (shots[fr] ? fr : img);
};
const scrOf = {}; reg.screens.forEach((s) => s.codes.forEach((c) => { if (!scrOf[c]) scrOf[c] = s.id; }));
const ver = (code) => { const v = vers[code]; if (!v) return null; const l = v.versions.find((x) => x.id === v.latest); return l ? { sprint: l.sprint, tickets: l.tickets || [] } : null; };

/* business rules, exactly as the canvas's Spec builds them (index.html RULES + jira-rules.json, 30 Nov): the Jira
   tickets' rules and acceptance criteria are the source; a canvas rule a ticket covers gives way to it, a canvas rule no
   ticket carries says so; the old ClickUp ticket rules are gone. A rule sits on a screen when its screen IDs name it or
   one of the states it collects or shows is a state of the screen. */
const html = fs.readFileSync(new URL("index.html", FC), "utf8");
const arr = (from, to) => Function("return " + html.slice(from, to))();
const ra = html.indexOf("var RULES = [") + 12; let ri = ra, depth = 0;
for (; ri < html.length; ri++) { if (html[ri] === "[") depth++; else if (html[ri] === "]" && !--depth) break; }
const JR = rd("jira-rules.json"), cov = JR.canvas || {}, tname = {}, gone = {};
(JR.tickets || []).forEach((t) => { tname[t.key] = t.summary; });
JR.rules.forEach((r) => { if (r.replaces) gone[r.replaces] = r.id; });
const JIRA = "https://fronted-tech.atlassian.net/browse/";
const RULES = [];
for (const r of arr(ra, ri + 1)) {
  const c = cov[r.id]; if (c && c.covered && c.covered.length) continue; if (c && c.dropped) continue;   /* Angel, 1 Dec */
  const deferred = /^Deferred \u00b7 /.test(r.title) || /^Deferred · /.test(r.title);
  RULES.push({ id: r.id, title: r.title.replace(/^Deferred · /, ""), text: r.text || "", status: deferred ? "deferred" : c && c.notInTicket ? "notInTicket" : r.status === "agreed" ? "agreed" : "confirm",
    kind: "rule", ticket: "", source: "Canvas rule", screens: [], at: [...new Set([...(r.collect || []), ...(r.shows || [])])] });
}
for (const r of JR.rules) {
  if (gone[r.id]) continue;
  RULES.push({ id: r.id, title: r.title, text: r.text || "", status: "agreed", kind: r.kind || "rule", ticket: r.ticket, source: r.ticket + (tname[r.ticket] ? " · " + tname[r.ticket] : ""),
    link: JIRA + r.ticket, screens: r.screens || [], at: r.shows || [] });
}
const rulesOf = (id, codes) => {
  const set = new Set(codes);
  return RULES.filter((r) => r.screens.includes(id) || r.at.some((c) => set.has(c)))
    .map((r) => ({ id: r.id, title: r.title, text: r.text, status: r.status, kind: r.kind, ticket: r.ticket, source: r.source, link: r.link || "", on: r.at.filter((c) => set.has(c)) }));
};

/* screens: each state once, with the flow it's from */
const firstFlow = {};
Object.entries(steps).forEach(([slug, f]) => f.steps.forEach((s) => { const k = s.shot || s.code; if (!firstFlow[k]) firstFlow[k] = { slug, t: s.t }; }));
const screens = reg.screens.map((s) => {
  const p = parts[s.id] || { components: [] };
  return {
    id: s.id, role: s.role, name: s.name, kind: s.kind, page: s.page,
    canvas: CANVAS + "?f=" + encodeURIComponent("scr:" + s.id) + "&v=screens",
    rules: rulesOf(s.id, s.codes),
    parts: p.components.map((c) => ({ name: c.name, kind: c.kind, story: c.story, id: c.story })),
    states: s.codes.map((c) => ({ code: c, t: (firstFlow[c] || {}).t || "", flow: firstFlow[c] ? (fids[firstFlow[c].slug] || {}).id || "" : "", img: latestImg(c), v: ver(c) }))
      .sort((a, b) => (a.code === s.rep ? -1 : b.code === s.rep ? 1 : 0)),
  };
});

/* flows: main flows with their subflows, edge cases, errors and requirements under them */
const roleOfFlow = (slug) => { const f = steps[slug]; if (!f) return "Other"; for (const st of f.steps) { const sc = scrOf[st.shot] || scrOf[st.code]; if (sc) return reg.screens.find((x) => x.id === sc).role; } return "Other"; };
const ruleIds = (codes, scrIds) => { const set = new Set(codes); return RULES.filter((r) => r.status !== "deferred" && (r.at.some((c) => set.has(c)) || r.screens.some((x) => scrIds.has(x)))).map((r) => r.id); };
const flowOut = (slug) => {
  const m = fids[slug], f = steps[slug] || { steps: [] };
  const codes = f.steps.map((s) => s.shot || s.code), scrIds = new Set(codes.map((c) => scrOf[c]).filter(Boolean));
  return { id: m.id, slug, kind: m.kind, name: m.name, goal: m.goal || "", canvas: CANVAS + "?f=" + encodeURIComponent(slug) + "&v=screens",
    rules: ruleIds(codes, scrIds),
    steps: f.steps.map((s) => { const k = s.shot || s.code; return { code: k, t: s.t, scr: scrOf[k] || "", img: latestImg(k), v: ver(k) }; }) };
};
const kids = {}; Object.entries(fids).forEach(([slug, m]) => { if (m.parent && !m.archived) (kids[m.parent] = kids[m.parent] || []).push(slug); });   /* archived flows (OC, 30 Nov) left out */
const mainSlugs = Object.entries(fids).filter(([, m]) => m.kind === "main").map(([s]) => s);
const under = (slug) => (kids[slug] || []).flatMap((k) => [k, ...under(k)]);
const flows = mainSlugs.map((slug) => ({ ...flowOut(slug), role: roleOfFlow(slug), ways: under(slug).map(flowOut) }))
  .sort((a, b) => a.id.localeCompare(b.id));

fs.mkdirSync(new URL("../src/data/", import.meta.url), { recursive: true });
/* every rule a flow names, once, by id (flows point at them) */
const used = new Set(flows.flatMap((f) => [f, ...f.ways].flatMap((x) => x.rules)));
const rules = Object.fromEntries(RULES.filter((r) => used.has(r.id)).map((r) => [r.id, { id: r.id, title: r.title, text: r.text, status: r.status, kind: r.kind, ticket: r.ticket, source: r.source, link: r.link || "", on: [] }]));
fs.writeFileSync(new URL("../src/data/screens-flows.json", import.meta.url), JSON.stringify({ canvas: CANVAS, screens, flows, rules }));

/* story files: one per role, one export per ID */
const ROLES = ["Contractor", "Employee", "Client admin", "Fronted admin", "Internal", "Other"];
const file = (r) => r.replace(/[^A-Za-z]/g, "");
const exp = (id) => id.replace(/[^A-Za-z0-9]/g, "_");
let nS = 0, nF = 0;
/* each file's fixed Storybook id (scripts/component-ids.mjs): design-system-screen-<role>, design-system-flow-<role> */
const slugR = (r) => r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/* write a story file only when it changes, through a temp file and a rename, so Storybook's indexer never reads half a file */
const put = (u, txt) => { const f = u.pathname; if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === txt) return; fs.writeFileSync(f + ".tmp", txt); fs.renameSync(f + ".tmp", f); };
for (const r of ROLES) {
  const ss = screens.filter((s) => s.role === r);
  if (ss.length) {
    nS += ss.length;
    put(new URL(`../src/Screens${file(r)}.stories.tsx`, import.meta.url),
      `/* Generated by scripts/screens-flows.mjs: one story per screen ID. Don't edit by hand. */\nimport type { Meta, StoryObj } from "@storybook/react";\nimport { ScreenPage } from "./_screensFlows";\n\nconst meta: Meta = { id: "design-system-screen-${slugR(r)}", title: "Screens/${r}", parameters: { layout: "fullscreen", options: { showPanel: false }, controls: { disable: true } }, tags: ["screen"] };\nexport default meta;\ntype Story = StoryObj;\n\n` +
      ss.map((s) => `export const ${exp(s.id)}: Story = { name: ${JSON.stringify(s.id + " " + s.name)}, render: () => <ScreenPage id="${s.id}" /> };`).join("\n") + "\n");
  }
  const ff = flows.filter((f) => f.role === r);
  if (ff.length) {
    nF += ff.length;
    put(new URL(`../src/Flows${file(r)}.stories.tsx`, import.meta.url),
      `/* Generated by scripts/screens-flows.mjs: one story per main flow ID, its subflows and edge cases inside. Don't edit by hand. */\nimport type { Meta, StoryObj } from "@storybook/react";\nimport { FlowPage } from "./_screensFlows";\n\nconst meta: Meta = { id: "design-system-flow-${slugR(r)}", title: "Flows/${r}", parameters: { layout: "fullscreen", options: { showPanel: false }, controls: { disable: true } }, tags: ["flow"] };\nexport default meta;\ntype Story = StoryObj;\n\n` +
      ff.map((f) => `export const ${exp(f.id)}: Story = { name: ${JSON.stringify(f.id + " " + f.name.replace(/\s*\(DEV-\d+\)$/, ""))}, render: () => <FlowPage id="${f.id}" /> };`).join("\n") + "\n");
  }
}
console.log(`${nS} screens · ${nF} main flows (${flows.reduce((n, f) => n + f.ways.length, 0)} subflows and edge cases inside)`);
