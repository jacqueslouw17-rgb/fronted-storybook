import { tokensTheme } from "./src/tailwind-tokens.js";

/* Every scale is a token (src/tokens.css, the one source for Storybook and the prototype; 30 Nov): colours, space, type,
   radius, motion, control sizes, borders, opacity, layers and breakpoints come from src/tailwind-tokens.js, which reads
   the token names. Nothing here repeats a scale; change a value in tokens.css. */
const t = tokensTheme("src/tokens.css", { extraRoles: true });

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{ts,tsx}", "./.storybook/**/*.{ts,tsx}"],
  theme: {
    screens: t.screens,
    extend: {
      ...t.extend,
      backgroundImage: {
        "gradient-primary": "var(--ds-gradient-primary)",
      },
      // NOTE: custom shadows (subtle/card/elevated/overlay) are plain utilities in globals.css reading --ds-shadow-*,
      // NOT here: Tailwind's boxShadow key wraps the value in the ring-shadow composition (two leading `0 0 #0000`
      // layers), which the live app does not; plain utilities keep the computed box-shadow identical to the flows.
      fontFamily: {
        sans: ["var(--ds-font-ui)"],
      },
    },
  },
  plugins: [],
};
