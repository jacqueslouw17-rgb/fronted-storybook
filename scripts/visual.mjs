// Visual tests for every story: the Storybook twin of the prototype's flow-canvas/tools/regress.mjs (same per-pixel
// rule, same red-over-faded diff images, same report.json shape). Nothing new to install: Playwright is already a dev
// dependency here, and PNGs are read and written with node:zlib.
//
//   npm run visual                       built storybook-static (served on a free port), theme fronted
//   npm run visual -- --url http://localhost:6009        the running Storybook instead
//   npm run visual -- --themes fronted,interim           each theme, baselines in visual-baseline/<theme>/
//   npm run visual -- --only patterns-notice             story ids containing this text (comma-separated)
//   npm run visual -- --update                           accept the current screenshots as the new baseline
//   --threshold <n>  per-pixel difference (max over R,G,B, 0-255) that counts as changed; default 48 (as regress.mjs)
//   --limit <pct>    % of changed pixels above which a story is reported changed; default 0 (stories render the same every run)
//   --width <px>     viewport width; default 1280 (height 800, full-page shots)
//
// First run (no baseline for a story): its screenshot becomes the baseline. Every run writes visual-report/:
// current/<theme>/<id>.png, diff/<theme>/<id>.png (changed pixels red over a faded copy of the new shot),
// report.json and report.html (changed stories first, with % and the three images). Exit 1 when any story changed
// or failed to render.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf("--" + name); if (i < 0) return dflt; const v = args[i + 1]; args.splice(i, 2); return v; };
const flag = (name) => { const i = args.indexOf("--" + name); if (i < 0) return false; args.splice(i, 1); return true; };
const URL_ARG = opt("url", "");
const THEMES = opt("themes", opt("theme", "fronted")).split(",").filter(Boolean);
const ONLY = opt("only", "").split(",").filter(Boolean);
const THRESH = Number(opt("threshold", 48));
const LIMIT = Number(opt("limit", 0));
const WIDTH = Number(opt("width", 1280));
const JOBS = Number(opt("jobs", 4));
const UPDATE = flag("update");
const BASE = path.join(ROOT, "visual-baseline");
const OUT = path.join(ROOT, "visual-report");
const STATIC = path.join(ROOT, "storybook-static");

/* ---- PNG, read and written with zlib (8-bit gray / RGB / gray+alpha / RGBA, not interlaced: what Chromium writes) ---- */
const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc32 = (buf) => { let c = -1; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function readPng(buf) {
  let p = 8, W = 0, H = 0, depth = 0, type = 0, interlace = 0; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), kind = buf.toString("ascii", p + 4, p + 8), data = buf.subarray(p + 8, p + 8 + len);
    if (kind === "IHDR") { W = data.readUInt32BE(0); H = data.readUInt32BE(4); depth = data[8]; type = data[9]; interlace = data[12]; }
    else if (kind === "IDAT") idat.push(data);
    else if (kind === "IEND") break;
    p += 12 + len;
  }
  const ch = { 0: 1, 2: 3, 4: 2, 6: 4 }[type];
  if (depth !== 8 || !ch || interlace) throw new Error(`unsupported PNG (depth ${depth}, type ${type}, interlace ${interlace})`);
  const raw = zlib.inflateSync(Buffer.concat(idat)), stride = W * ch, px = Buffer.alloc(stride * H), rgb = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, row = y * stride, up = row - stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? px[row + x - ch] : 0, b = y ? px[up + x] : 0, c = x >= ch && y ? px[up + x - ch] : 0;
      let v = raw[src + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[row + x] = v & 255;
    }
  }
  /* to RGB over white (a transparent pixel reads as the page behind it) */
  for (let i = 0, o = 0; i < px.length; i += ch, o += 3) {
    const g = ch < 3, al = ch === 4 ? px[i + 3] / 255 : ch === 2 ? px[i + 1] / 255 : 1;
    for (let k = 0; k < 3; k++) rgb[o + k] = Math.round((g ? px[i] : px[i + k]) * al + 255 * (1 - al));
  }
  return { width: W, height: H, data: rgb };
}
function writePng(file, W, H, rgb) {
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) rgb.copy(raw, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3);
  const chunk = (kind, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(kind, 4, "ascii"); data.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, 8 + data.length)), 8 + data.length); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]));
}

/* The regress.mjs rule: a pixel changed when any channel moved more than THRESH; outside the smaller image counts too */
function compare(a, b, diffFile) {
  const W = Math.max(a.width, b.width), H = Math.max(a.height, b.height), out = Buffer.alloc(W * H * 3);
  let n = 0, x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const inA = x < a.width && y < a.height, inB = x < b.width && y < b.height, ia = (y * a.width + x) * 3, ib = (y * b.width + x) * 3, o = (y * W + x) * 3;
    const d = inA && inB ? Math.max(Math.abs(a.data[ia] - b.data[ib]), Math.abs(a.data[ia + 1] - b.data[ib + 1]), Math.abs(a.data[ia + 2] - b.data[ib + 2])) : 255;
    if (d > THRESH) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; out[o] = 230; out[o + 1] = 20; out[o + 2] = 60; }
    else for (let k = 0; k < 3; k++) out[o + k] = 255 - (255 - b.data[ib + k]) * 0.25;
  }
  if (n) writePng(diffFile, W, H, out);
  const pct = (100 * n) / (W * H);
  return { pct: Math.round(pct * 1000) / 1000, px: n, box: n ? [x0, y0, x1, y1] : null, size: a.width !== b.width || a.height !== b.height ? `${a.width}x${a.height} → ${b.width}x${b.height}` : undefined };
}

/* ---- where the stories come from: the running Storybook, or storybook-static served here ---- */
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff" };
let server = null, SB = URL_ARG.replace(/\/$/, "");
if (!SB) {
  if (!fs.existsSync(path.join(STATIC, "index.json"))) { console.log("No storybook-static/index.json: run `npm run build-storybook`, or pass --url http://localhost:6009"); process.exit(2); }
  server = http.createServer((req, res) => {
    let f = path.join(STATIC, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!f.startsWith(STATIC)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  SB = `http://127.0.0.1:${server.address().port}`;
}
const index = await (await fetch(SB + "/index.json")).json();
const stories = Object.values(index.entries).filter((e) => e.type === "story" && (!ONLY.length || ONLY.some((o) => e.id.includes(o))));
console.log(`${stories.length} stories × ${THEMES.join(", ")} from ${URL_ARG || "storybook-static"} (threshold ${THRESH}, limit ${LIMIT}%)`);

/* ---- screenshot each story, steadily: no animation, no caret, fonts loaded, the ID tag hidden ---- */
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 800 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
const STEADY = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}";
fs.rmSync(OUT, { recursive: true, force: true });
const rows = [];
const queue = THEMES.flatMap((theme) => stories.map((s) => ({ theme, s })));
await Promise.all(Array.from({ length: Math.min(JOBS, queue.length) }, async () => {
  const page = await ctx.newPage();
  for (let job; (job = queue.shift());) {
    const { theme, s } = job, rel = path.join(theme, s.id + ".png"), row = { id: s.id, title: s.title, name: s.name, theme };
    try {
      await page.goto(`${SB}/iframe.html?viewMode=story&id=${encodeURIComponent(s.id)}&globals=ids:hide;theme:${theme}`, { waitUntil: "load", timeout: 60000 });
      await page.waitForSelector("#storybook-root > *, #storybook-docs > *", { timeout: 20000 });
      await page.addStyleTag({ content: STEADY });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(300);
      const err = await page.$eval(".sb-show-errordisplay #error-message", (e) => e.textContent).catch(() => null);
      if (err) throw new Error(err.trim().split("\n")[0]);
      /* a steady shot: take it again until two in a row match (an open menu or popover can still be settling) */
      let png = await page.screenshot({ fullPage: true, animations: "disabled", caret: "hide" });
      for (let i = 0; i < 4; i++) {
        await page.waitForTimeout(250);
        const again = await page.screenshot({ fullPage: true, animations: "disabled", caret: "hide" });
        if (again.equals(png)) break;
        png = again;
      }
      const cur = path.join(OUT, "current", rel); fs.mkdirSync(path.dirname(cur), { recursive: true }); fs.writeFileSync(cur, png);
      const base = path.join(BASE, rel);
      if (UPDATE || !fs.existsSync(base)) {
        const had = fs.existsSync(base);
        fs.mkdirSync(path.dirname(base), { recursive: true }); fs.writeFileSync(base, png);
        Object.assign(row, { status: had ? "updated" : "new" });
      } else {
        const r = compare(readPng(fs.readFileSync(base)), readPng(png), path.join(OUT, "diff", rel));
        Object.assign(row, r, { status: r.size ? "size" : r.pct > LIMIT ? "changed" : r.px ? "noise" : "same", baseline: path.relative(OUT, base), current: path.relative(OUT, cur) }, r.px ? { diff: path.join("diff", rel) } : {});
      }
    } catch (e) { Object.assign(row, { status: "failed", error: String(e.message || e).slice(0, 300) }); }
    rows.push(row);
    process.stdout.write(row.status === "same" || row.status === "new" ? "." : row.status[0].toUpperCase());
  }
  await page.close();
}));
await browser.close();
if (server) server.close();

/* ---- report ---- */
const order = { changed: 0, size: 1, failed: 2, noise: 3, new: 4, updated: 5, same: 6 };
rows.sort((a, b) => order[a.status] - order[b.status] || (b.pct || 0) - (a.pct || 0) || a.id.localeCompare(b.id));
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify({ source: URL_ARG || "storybook-static", themes: THEMES, threshold: THRESH, limit: LIMIT, width: WIDTH, rows }, null, 1));
const by = (s) => rows.filter((r) => r.status === s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const shown = rows.filter((r) => ["changed", "size", "failed", "noise"].includes(r.status));
fs.writeFileSync(path.join(OUT, "report.html"), `<!doctype html><meta charset="utf-8"><title>Storybook visual report</title>
<style>body{font:14px/1.5 system-ui,sans-serif;margin:24px;color:#1e1e1e}h1{font-size:20px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #e5e7eb;padding:8px;vertical-align:top;text-align:left}img{max-width:360px;border:1px solid #e5e7eb}.changed,.size,.failed{color:#b91c1c;font-weight:600}.noise{color:#8a4b03}</style>
<h1>Storybook visual report</h1>
<p>${rows.length} shots: ${by("same").length} same, ${by("noise").length} under ${LIMIT}%, ${by("changed").length + by("size").length} changed, ${by("failed").length} failed, ${by("new").length} new baselines${UPDATE ? `, ${by("updated").length} baselines updated` : ""}. Threshold ${THRESH}, limit ${LIMIT}%.</p>
${shown.length ? `<table><tr><th>Story</th><th>Theme</th><th>Status</th><th>Baseline</th><th>Current</th><th>Diff</th></tr>${shown.map((r) => `<tr><td>${esc(r.title)} › ${esc(r.name)}<br><code>${esc(r.id)}</code></td><td>${r.theme}</td><td class="${r.status}">${r.status}${r.pct != null ? ` ${r.pct}%` : ""}${r.size ? `<br>${r.size}` : ""}${r.error ? `<br>${esc(r.error)}` : ""}</td><td>${r.baseline ? `<img src="${r.baseline}">` : ""}</td><td>${r.current ? `<img src="${r.current}">` : ""}</td><td>${r.diff ? `<img src="${r.diff}">` : ""}</td></tr>`).join("")}</table>` : "<p>Nothing changed.</p>"}`);

console.log(`\n\n${rows.length} shots: ${by("same").length} same, ${by("noise").length} under ${LIMIT}%, ${by("changed").length + by("size").length} changed, ${by("failed").length} failed, ${by("new").length} new baselines` + (UPDATE ? `, ${by("updated").length} updated` : ""));
for (const r of by("noise")) console.log("  noise  ", (r.pct + "%").padStart(8), r.theme, r.id);
for (const r of [...by("changed"), ...by("size")]) console.log("  CHANGED", (r.pct + "%").padStart(8), r.theme, r.id, r.size || "", r.diff ? path.join(OUT, r.diff) : "");
for (const r of by("failed")) console.log("  FAILED ", r.theme, r.id, r.error);
console.log("\nreport", path.join(OUT, "report.html"));
process.exit(by("changed").length || by("size").length || by("failed").length ? 1 : 0);
