import type { Config } from "tailwindcss";

// Colours are the contrast-tested palette from the research brief.
// Change a value here and the whole site updates.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#0E1110",
        surface: "#151917",
        ink: "#ECE8E1",
        muted: "#A39F96",
        accent: "#46B982",
        coral: "#F2705E",
        line: "#262B28",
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
