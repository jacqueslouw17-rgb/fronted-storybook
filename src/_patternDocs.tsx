import * as React from "react";
import type { Decorator, StoryObj } from "@storybook/react";
import { DocTable, Section, wrap } from "./_docTable";

/* Pattern and template pages (30 Nov): every page says what it does at a phone, a tablet and a desktop width, and has a
   Phone story that opens it at 390px. The widths are Storybook's viewports (.storybook/preview.ts) and the Tailwind
   breakpoints (sm 640, md 768, lg 1024). */

export type Adaptive = { phone: React.ReactNode; tablet: React.ReactNode; desktop: React.ReactNode; how?: [React.ReactNode, React.ReactNode, React.ReactNode] };

/** "Responsive and adaptive": what the pattern does at 390, 768 and 1280 */
export function ResponsiveNotes({ phone, tablet, desktop, how = ["", "", ""] }: Adaptive) {
  return (
    <Section title="Responsive and adaptive" sub="Toolbar → Viewport (Mobile 390 · Tablet 768 · Desktop 1280), or the Phone story.">
      <DocTable head={["Width", "What it does", "How"]} w0={130} wLast={300} rows={[
        ["Phone · 390", phone, how[0]],
        ["Tablet · 768", tablet, how[1]],
        ["Desktop · 1280", desktop, how[2]],
      ]} />
    </Section>
  );
}

/** Adds the Responsive section under one story of the file (its page), so the notes sit on the page, not on every state */
export const withResponsive = (storyName: string, notes: Adaptive): Decorator => (Story, ctx) =>
  ctx.name === storyName ? (
    <>
      <Story />
      <div style={{ ...wrap, paddingTop: 0, maxWidth: 1240 }}><ResponsiveNotes {...notes} /></div>
    </>
  ) : <Story />;

/** The same story at the Mobile viewport (390) */
export const phoneOf = (s: StoryObj, name = "Phone"): StoryObj => ({ ...s, name, parameters: { ...(s.parameters || {}), viewport: { defaultViewport: "mobile" } } });

/** "Versions": what the screens drew before the Latest, kept so a captured older screen still has its reference */
export function Versions({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <Section title="Versions · older version" sub={sub || "What the older captured screens still show. The Latest is above; new screens use it."}>
      <div style={{ opacity: 0.92 }}>{children}</div>
    </Section>
  );
}
