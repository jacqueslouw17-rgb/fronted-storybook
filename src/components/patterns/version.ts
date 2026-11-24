/**
 * Which design a shared pattern draws (src/components/patterns, the same files in fronted-storybook and the prototype).
 *   latest    the Storybook design: warning and info from the Fronted feedback tokens, the blue pill with its fill.
 *   captured  what the canvas captures show, kept so every captured screen stays as it is (AGENTS.md: design changes
 *             are versions). The prototype draws `captured` unless the page has &ds=1, kept in the tab (&ds=0 clears it).
 * Storybook sets window.__FRONTED_PATTERNS__ = "latest" in .storybook/preview.ts. A `version` prop on a pattern wins.
 * Each pattern carries data-ds="<its Storybook story id>", so the canvas lights it as in use.
 * Keep this file byte-identical in both repos: `npm run patterns:check` in fronted-storybook compares them.
 */
export type PatternVersion = "latest" | "captured";

export const patternVersion = (): PatternVersion => {
  if (typeof window === "undefined") return "latest";
  if ((window as unknown as { __FRONTED_PATTERNS__?: string }).__FRONTED_PATTERNS__ === "latest") return "latest";
  try {
    const q = new URLSearchParams(window.location.search).get("ds");
    if (q === "1") sessionStorage.setItem("fronted:ds", "1");
    if (q === "0") sessionStorage.removeItem("fronted:ds");
    return q === "1" || sessionStorage.getItem("fronted:ds") === "1" ? "latest" : "captured";
  } catch {
    return "captured";
  }
};

/** The design to draw: the prop if given, else the page's */
export const useLatest = (version?: PatternVersion): boolean => (version || patternVersion()) === "latest";
