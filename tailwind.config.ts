import type { Config } from "tailwindcss";

// Colours are the contrast-tested palette from the research brief.
// Change a value here and the whole site updates.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "rgb(var(--page) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        secondary: "rgb(var(--secondary) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        coral: "rgb(var(--coral) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        serif: ['"Fraunces Variable"', "Georgia", "serif"],
      },
      maxWidth: {
        read: "680px",
        wide: "960px",
      },
    },
  },
  plugins: [],
};

export default config;
