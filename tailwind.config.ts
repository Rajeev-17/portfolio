import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--bg, #0f0f0f)",
        foreground: "var(--text, #f3f3f3)",
        accent: "var(--accent, #ff7f66)",
        muted: "var(--muted, #a1a1aa)",
        mustard: "var(--gold, #f4d06f)",
        ink: "#10100f",
        paper: "#f4f0e9",
        ember: "#ff795c",
        citrus: "#e9bd6c",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-inter)", "Arial", "sans-serif"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
