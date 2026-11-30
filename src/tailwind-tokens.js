/* Tailwind's theme from the tokens (30 Nov): one source for both repos. Each config calls tokensTheme(<path to tokens.css>)
   and spreads the result into theme.extend, so every scale (space, type, radius, motion, sizes, borders, opacity, layers,
   breakpoints, colours) is the tokens' own; neither config hard-codes a scale. The prototype gets this file synced next to
   its copy of tokens.css (src/foundation/, by flow-canvas/tools/sync-shared.mjs). Edit it here, in fronted-storybook. */
import fs from "node:fs";

/* extraRoles: colour roles Storybook has and the prototype doesn't yet (emphasis, warning, accent-amber, a bare tone like
   bg-accent-green/20). The prototype's screens already carry ~300 such classes that render nothing today, so turning
   these on there would change them: a design decision, kept off until it's made. */
export function tokensTheme(tokensPath, { extraRoles = false } = {}) {
  const css = fs.readFileSync(tokensPath, "utf8");
  /* every --ds-<group>-<key> declared, in file order, once */
  const keys = (group) => [...new Set([...css.matchAll(new RegExp(`--ds-${group}-([a-z0-9-]+)\\s*:`, "g"))].map((m) => m[1]))];
  const v = (name) => `var(--ds-${name})`;
  const ds = (token) => `color-mix(in srgb, var(${token}) calc(<alpha-value> * 100%), transparent)`;
  const tone = (hue) => ({ ...(extraRoles ? { DEFAULT: ds(`--ds-tone-${hue}-outline`) } : {}), outline: ds(`--ds-tone-${hue}-outline`), fill: ds(`--ds-tone-${hue}-fill`), text: ds(`--ds-tone-${hue}-text`) });
  const feedback = (kind) => Object.fromEntries(["bg", "fg", "border", "solid"].map((role) => [role, ds(`--ds-feedback-${kind}-${role}`)]));
  const px = (name) => (css.match(new RegExp(`--ds-${name}\\s*:\\s*([0-9.]+px)`)) || [])[1];

  const space = Object.fromEntries(keys("space").map((k) => [k.replace(/^(\d+)-5$/, "$1.5"), v(`space-${k}`)]));
  const sizes = Object.fromEntries(keys("size").map((k) => [k, v(`size-${k}`)]));   /* h-control-md, size-icon-sm, h-row */
  return {
    screens: Object.fromEntries(keys("bp").map((k) => [k, px(`bp-${k}`)]).filter(([, x]) => x).sort((a, b) => parseFloat(a[1]) - parseFloat(b[1]))),
    extend: {
      spacing: { ...space, ...sizes },
      fontSize: Object.fromEntries(keys("text").map((k) => [k, [v(`text-${k}`), { lineHeight: v(`leading-${k}`), letterSpacing: v(`tracking-${k}`) }]])),
      fontWeight: { normal: v("weight-regular"), medium: v("weight-medium"), semibold: v("weight-semibold"), bold: v("weight-bold") },
      borderRadius: {
        ...Object.fromEntries(keys("radius-scale").map((k) => [k === "default" ? "DEFAULT" : k, v(`radius-scale-${k}`)])),
        button: v("radius-button"), chip: v("radius-chip"), input: v("radius-input"), control: v("radius-control"), card: v("radius-card"), sheet: v("radius-sheet"),
      },
      transitionDuration: { DEFAULT: v("duration-fast"), 150: v("duration-fast"), 200: v("duration-base"), 300: v("duration-slow") },
      transitionTimingFunction: { DEFAULT: v("ease-standard"), "in-out": v("ease-standard"), out: v("ease-out"), in: v("ease-in") },
      borderWidth: { DEFAULT: v("border-width"), 2: v("border-width-strong") },
      opacity: { disabled: v("opacity-disabled") },
      zIndex: Object.fromEntries(keys("z").map((k) => [k, v(`z-${k}`)])),
      colors: {
        border: ds("--ds-color-border"),
        input: ds("--ds-color-input"),
        ring: ds("--ds-color-focus-ring"),
        background: ds("--ds-color-bg"),
        foreground: ds("--ds-color-text"),
        primary: { DEFAULT: ds("--ds-color-primary"), foreground: ds("--ds-color-primary-fg") },
        ...(extraRoles ? { emphasis: ds("--ds-color-emphasis"), warning: { DEFAULT: ds("--ds-color-warning"), foreground: ds("--ds-color-warning-fg") }, "accent-amber": tone("amber") } : {}),
        secondary: { DEFAULT: ds("--ds-color-secondary"), foreground: ds("--ds-color-secondary-fg") },
        destructive: { DEFAULT: ds("--ds-color-danger"), foreground: ds("--ds-color-danger-fg") },
        muted: { DEFAULT: ds("--ds-color-surface-sunken"), foreground: ds("--ds-color-text-muted") },
        accent: { DEFAULT: ds("--ds-color-accent"), foreground: ds("--ds-color-accent-fg") },
        popover: { DEFAULT: ds("--ds-color-surface"), foreground: ds("--ds-color-text") },
        card: { DEFAULT: ds("--ds-color-surface"), foreground: ds("--ds-color-text") },
        success: { DEFAULT: ds("--ds-color-success"), foreground: ds("--ds-color-success-fg") },
        "feedback-success": feedback("success"),
        "feedback-warning": feedback("warning"),
        "feedback-danger": feedback("danger"),
        "feedback-info": feedback("info"),
        "accent-green": tone("green"), "accent-yellow": tone("yellow"), "accent-blue": tone("blue"), "accent-purple": tone("purple"),
      },
    },
  };
}
