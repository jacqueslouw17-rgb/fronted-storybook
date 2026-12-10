/* Design checks (10 Dec, after the Raya kit's "Off the design system" and tap-target highlights): an overlay on the running
   prototype, never part of a capture.
   - Off system: a text, background or border colour that no token gives (any --* custom property on the page's
     stylesheets, in light, dark and both brands; a token's opacity variants count as the token).
   - Tap targets: a button, link, field or other control smaller than 24 × 24 px (WCAG 2.2 AA, 2.5.8).
   A copy of fronted-design-system/src/play/checks.ts (Studio's Play live checks); here, on from the Checks toolbar. */

type Check = "offsys" | "tap";
let on: Check[] = [];
let tokens: Set<string> | null = null;
let layer: HTMLDivElement | null = null;
let timer = 0;
let mo: MutationObserver | null = null;

const rgbOf = (probe: HTMLElement, v: string): string | null => {
  probe.style.color = "";
  probe.style.color = v;
  if (!probe.style.color) return null;
  const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(getComputedStyle(probe).color);
  return m ? `${Math.round(+m[1])},${Math.round(+m[2])},${Math.round(+m[3])}` : null;
};

/* every colour a token can give: each custom property's value, read as a colour, or as shadcn's bare "H S% L%" channels */
function tokenSet(): Set<string> {
  const names = new Set<string>();
  const walk = (rules: CSSRuleList) => {
    for (const r of Array.from(rules)) {
      const st = (r as CSSStyleRule).style;
      if (st) for (let i = 0; i < st.length; i++) if (st[i].startsWith("--")) names.add(st[i] + "\u0000" + st.getPropertyValue(st[i]).trim());
      const inner = (r as CSSGroupingRule).cssRules; if (inner) walk(inner);
    }
  };
  for (const sh of Array.from(document.styleSheets)) { try { walk(sh.cssRules); } catch { /* another origin */ } }
  const probe = document.createElement("i"); probe.style.display = "none"; document.body.appendChild(probe);
  const set = new Set<string>(["0,0,0", "255,255,255"]);
  names.forEach((nv) => {
    const v = nv.split("\u0000")[1]; if (!v || /var\(/.test(v) && !/^hsl|^rgb|^#/.test(v)) return;
    const a = rgbOf(probe, v) || (/^[\d.]+\s+[\d.]+%\s+[\d.]+%/.test(v) ? rgbOf(probe, `hsl(${v.split("/")[0].trim()})`) : null);
    if (a) set.add(a);
  });
  /* what the page actually resolves its tokens to right now (vars that point at other vars) */
  const root = getComputedStyle(document.documentElement);
  names.forEach((nv) => { const n = nv.split("\u0000")[0]; const v = root.getPropertyValue(n).trim(); if (!v) return; const a = rgbOf(probe, v) || rgbOf(probe, `hsl(${v})`); if (a) set.add(a); });
  probe.remove();
  return set;
}

const parse = (c: string) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c); return m ? { rgb: `${Math.round(+m[1])},${Math.round(+m[2])},${Math.round(+m[3])}`, a: m[4] === undefined ? 1 : +m[4] } : null; };
const hex = (rgb: string) => "#" + rgb.split(",").map((n) => (+n).toString(16).padStart(2, "0")).join("").toUpperCase();
/* on screen for real: the element (or something in it) is what's at its centre, so nothing clipped, scrolled away or covered */
const shown = (el: Element, r: DOMRect) => {
  const x = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1), y = Math.min(Math.max(r.top + r.height / 2, 0), innerHeight - 1);
  const top = document.elementFromPoint(x, y);
  return !!top && (top === el || el.contains(top));
};
const ownText = (el: Element) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent!.trim());
const CONTROL = 'button, a[href], input:not([type=hidden]), select, textarea, [role=button], [role=tab], [role=checkbox], [role=switch], [role=radio], [role=menuitem], [tabindex]:not([tabindex="-1"])';

function scan() {
  if (!layer) return;
  layer.textContent = "";
  if (!tokens) tokens = tokenSet();
  const off = new Map<string, number>(); let small = 0, offN = 0;
  const mark = (r: DOMRect, cls: string, tip: string) => {
    const b = document.createElement("div"); b.className = "fc-ck " + cls; b.title = tip;
    Object.assign(b.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    layer!.appendChild(b);
  };
  const all = document.body.querySelectorAll("*");
  for (const el of Array.from(all)) {
    if (el === layer || layer.contains(el) || el.closest("[data-fc-ck-skip]")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity === 0) continue;
    if (on.includes("offsys")) {
      const why: string[] = [];
      const t = ownText(el) && parse(cs.color); if (t && t.a > 0 && !tokens.has(t.rgb)) why.push("text " + hex(t.rgb));
      const bg = parse(cs.backgroundColor); if (bg && bg.a > 0 && !tokens.has(bg.rgb)) why.push("background " + hex(bg.rgb));
      if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none") { const bd = parse(cs.borderTopColor); if (bd && bd.a > 0 && !tokens.has(bd.rgb)) why.push("border " + hex(bd.rgb)); }
      if (why.length && shown(el, r)) { offN++; why.forEach((w) => off.set(w, (off.get(w) || 0) + 1)); mark(r, "off", "Off system: " + why.join(", ")); }
    }
    if (on.includes("tap") && el.matches(CONTROL) && !(el as HTMLInputElement).disabled && (r.width < 24 || r.height < 24) && shown(el, r)) {
      small++; mark(r, "tap", `Tap target ${Math.round(r.width)} × ${Math.round(r.height)} px, under 24 × 24`);
    }
  }
  const pill = document.createElement("div"); pill.className = "fc-ck-pill";
  const parts: string[] = [];
  if (on.includes("offsys")) parts.push(`<b class="o">${offN}</b> off system`);
  if (on.includes("tap")) parts.push(`<b class="t">${small}</b> small tap targets`);
  pill.innerHTML = parts.join(" · ");
  const top = Array.from(off.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (top.length) pill.title = "Most common off-system values:\n" + top.map(([k, n]) => `${k} × ${n}`).join("\n");
  layer.appendChild(pill);
}

const soon = () => { clearTimeout(timer); timer = window.setTimeout(scan, 250); };

function set(checks: Check[]) {
  on = checks.filter((c) => c === "offsys" || c === "tap");
  if (!on.length) { document.getElementById("fc-checks-css")?.remove(); layer?.remove(); layer = null; mo?.disconnect(); mo = null; removeEventListener("scroll", soon, true); removeEventListener("resize", soon); return; }
  if (!layer) {
    layer = document.createElement("div"); layer.id = "fc-checks"; layer.setAttribute("aria-hidden", "true");
    const css = document.createElement("style");
    css.textContent = `#fc-checks{position:fixed;inset:0;pointer-events:none;z-index:2147483646}
.fc-ck{position:fixed;box-sizing:border-box;border-radius:3px}
.fc-ck.off{outline:2px solid #E0336F;outline-offset:-1px;background:rgba(224,51,111,.08)}
.fc-ck.tap{outline:2px dashed #E07A00;outline-offset:1px}
.fc-ck-pill{position:fixed;left:12px;bottom:12px;padding:7px 11px;border-radius:999px;background:#141A28;color:#fff;font:500 12px/1 Inter,system-ui,sans-serif;box-shadow:0 6px 18px -6px rgba(0,0,0,.4)}
.fc-ck-pill b.o{color:#FF7AA8}.fc-ck-pill b.t{color:#FFB255}`;
    css.id = "fc-checks-css"; if (!document.getElementById(css.id)) document.head.appendChild(css);
    document.body.appendChild(layer);
    mo = new MutationObserver((ms) => { if (ms.some((m) => !layer || !layer.contains(m.target))) soon(); });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style"] });
    addEventListener("scroll", soon, true); addEventListener("resize", soon);
  }
  tokens = null;   // brand or mode may have changed
  scan();
}

/* Storybook: the Checks toolbar (preview.ts) calls this with the picked checks */
export function setChecks(checks: string[]) { set(checks as Check[]); }
