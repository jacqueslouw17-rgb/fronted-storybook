# Fronted design system (Storybook)

## Current state (22 Nov 2026)

The notes under "History" describe the first milestone and are out of date (ConfigPanel, Button.css and the
standalone preview are gone). What is here now:

- `src/components/ui/` — the shared components (shadcn + Radix), one file each; Icon and Typography with their stories.
- `src/components/flows/` — the patterns copied verbatim from the prototype (fronted-design-system/src/components/flows).
- `src/*.stories.tsx` — one page per component (`Components/…`) or pattern (`Patterns/…`), built from `_docTable.tsx`
  (PageHeader, Section, DocTable, Guidelines) and `guidance.tsx` (when to use, do / don't, keyboard, a11y).
- `src/tokens.css` / `tokens.json` — primitives (`--p-*`) and semantic tokens (`--ds-*`); `data-theme="fronted"` and
  `data-theme="interim"` (First Launch). See Foundations in the sidebar.
- Story ids are fixed (9 Dec 2026, as Prakash suggested): every story file's meta sets
  `id: "design-system-<name>"`, so URLs (`?path=/story/design-system-button--buttons`) don't change when a title or
  folder does. `<name>` is the component's name in kebab case; a kind word only where names would clash:
  components and patterns `design-system-<name>` · Foundations `design-system-tokens` · templates
  `design-system-template-<name>` · screens `design-system-screen-<role>` (stories `--scr-201`) · flows
  `design-system-flow-<role>` (stories `--flw-015`) · docs pages `design-system-<page>`. The variant after `--` is the
  story's export name. The "Component ID" tag on a component, pattern or template story is that full story id.
  `node scripts/component-ids.mjs` checks every story file has a unique id (run it after adding a story file) and writes
  the redirect in `.storybook/manager-head.html` / `preview-head.html`, which sends old links (title-derived ids and the
  old random IDs like `button-default-9001`, in `src/story-id-redirects.json`, frozen) to the new ids.

Run: `npx storybook dev -p 6009` (the canvas and agents expect :6009; `npm run storybook` uses 6006). Build:
`npm run build-storybook`.

Adding a pattern from the prototype: copy the markup verbatim into `src/components/flows/<name>.tsx` (same classes,
so the look matches), then a `Pattern<Name>.stories.tsx` with the doc page plus one story per real state (args, so
Controls work). If the prototype marks it with `data-ds="<story id>"`, use the title and export that give that id.
Gaps and the to-do list: fronted-design-system/flow-canvas/ux-resources/storybook-gaps.md.

Shared patterns: `src/components/patterns/` (Notice, Status Pill, Invoice Panel Header) is one implementation, the
same files in the prototype's `src/components/patterns/`. Change them here, copy them there, and check with
`npm run patterns:check`. They draw the Latest design here; the prototype draws the captured one unless the page has
`&ds=1` (`patterns/version.ts`). Warning and info colours are the feedback tokens as Tailwind colours
(`bg-feedback-warning-solid/15`, `text-feedback-info-fg`; Foundations › Colors).

Visual tests: `npm run visual` screenshots every story from `storybook-static` (build first) or `--url
http://localhost:6009`, compares with `visual-baseline/` (made on the first run) and writes `visual-report/report.html`
with each changed story, its % and a diff image. `--update` accepts the new shots; `--themes fronted,interim`,
`--only <id text>`. Same per-pixel rule as the prototype's flow-canvas/tools/regress.mjs; nothing extra installed.

## History

First pattern for the Fronted design system: the **Config Panel** — a right
slide-over (`Sheet`, side=right) with a dimmed overlay, opened from the
**primary button**. Rendered for **desktop, tablet and mobile**.

## What's here

```
fronted-storybook/
├─ config-panel-preview.html        ← no-build preview (open in any browser)
└─ src/
   ├─ tokens.css                    ← design tokens: PRIMITIVES + SEMANTIC
   ├─ tokens.json                   ← same tokens, W3C format (Figma/Tailwind/Style Dictionary)
   ├─ typography.css                ← type-scale classes (.ds-h1 … .ds-body)
   ├─ Button.tsx / Button.css       ← primary (brand pill) · secondary · gradient
   ├─ ConfigPanel.tsx / .css        ← the Sheet + overlay + accordion + footer
   ├─ ConfigPanel.stories.tsx       ← single story; sizes via viewport toolbar
   └─ Foundations.stories.tsx       ← Colors · Typography · Spacing & Radii · Buttons
```

## Design tokens

Two tiers (in `tokens.css`, mirrored in `tokens.json`):

- **Primitives** (`--p-*`) — the raw brand values pulled from **fronted.com**
  (Webflow): yellow `#FEECA6`, blue `#2563EB`, purple `#7C3BED`, green
  `#34D399`, teal ink `#063033`, neutral ramp, Clash Display + Inter, 4px
  spacing scale, radii (incl. `pill`), shadows, motion, breakpoints.
- **Semantic** (`--ds-*`) — role aliases components reference:
  `--ds-color-heading/text/border`, `--ds-action-primary-bg` (brand yellow
  pill), `--ds-action-gradient-bg` (product app blue→purple), `--ds-font-heading`
  (Clash Display) / `--ds-font-body` (Inter), etc.

**Always reference the semantic layer in components.** Add new patterns by
composing `--ds-*`; only touch `--p-*` when the brand itself changes.

Brand fonts load via `.storybook/preview-head.html` (Clash Display from
Fontshare, Inter from Google Fonts). Open **Foundations** in the sidebar to
browse every token visually.

### Brand vs product note
The marketing site (Webflow) and the product app diverge: marketing primary =
**yellow pill**. The design system commits fully to the **website** palette —
yellow primary, teal ink, neutrals, green/pink accents. The product app's
blue→purple gradient has been **retired** from the tokens.

**M1 · Panel** is a generic template (placeholder content): Main header,
subtext, Category 1 / Category 2, generic Label N fields. Two stories —
**Editable** (labelled inputs + footer) and **Read only** (label / value rows).
Switch Desktop / Tablet / Mobile from the viewport toolbar.

## See it now (no build)

Open `config-panel-preview.html` in a browser. Use the **Desktop / Tablet /
Mobile** toggle in the top bar, then click **Configure** to open the panel.
This file mirrors the Storybook story exactly and is the source for any
screenshots we pull back into FigJam.

## Add to the design-system repo

The repo (`jacqueslouw17-rgb/fronted-design-system`) is private, so this was
built standalone. To wire it in:

1. Copy `src/tokens.css`, `Button.*`, `ConfigPanel.*`, and
   `ConfigPanel.stories.tsx` into your components dir (e.g. `src/patterns/`).
2. Ensure `tokens.css` is imported once globally (or via `.storybook/preview`).
3. The story uses the **viewport addon** from `@storybook/addon-essentials`.
   Desktop/Tablet/Mobile viewports are defined inline in the story.
4. `npm run storybook` → **Patterns / M1 · Config Panel**.

The components are dependency-free so they run in any React Storybook. To bind
to the product's primitives, swap the root for your shadcn `<Sheet>` and the
sections for `<Accordion>` — the classNames already carry the token values.

## Tokens (source of truth)

Website palette from **fronted.com** (Webflow):

| token | value |
|---|---|
| primary (CTA) | yellow pill `#FEECA6`, radius `pill` |
| heading ink | teal `#063033` |
| body / muted / border | `#333333` / `#6B7280` / `#E2E2E2` |
| accents | green `#34D399`, pink `#F9CBCA`, yellow tint `#FFF2D7` |
| fonts | Clash Display (headings) · Inter (body) |
| backdrop | teal scrim `rgba(6,48,51,.55)` |
| radius (input/btn) | `8px` · pill for primary |
| sheet width | `576px` (full-width < 640px) |

## Responsive behaviour

- **≥ 640px** — fixed `576px` right slide-over.
- **< 640px** — full-width slide-over.

## Pattern states

- **Editable** — labelled inputs + Secondary / Primary footer (default).
- **Read only** — fields render as label / value rows, no footer (`readOnly` prop).
