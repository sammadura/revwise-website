import type { Config } from "tailwindcss";

// White ground, ink type, hairlines (2026-12 reset). The colors are the Design.md tokens,
// set as CSS variables in app/globals.css.
const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        "ink-secondary": "var(--ink-2)",
        "ink-muted": "var(--ink-3)",
        hairline: "var(--rule)",
        band: "var(--bg-band)",
      },
      fontFamily: {
        sans: ["var(--font-ui)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
