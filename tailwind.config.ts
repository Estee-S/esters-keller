import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: "#010F22",
        "ink-70": "#3A4456",
        muted: "#8A93A0",
        hairline: "#E4E9EE",
        paper: "#F7FBFE",
        cyan: "#5BC8F5",
        "cyan-soft": "#A9DDF6",
        "cyan-wash": "#EAF7FE",
        magenta: "#FF1F8E",
        lime: "#E2FF00",
        "st-blue": "#2E9BD6",
        "st-amber": "#F5A623",
        "st-green": "#1FBF4C",
      },
      fontFamily: {
        display: ["ABC Oracle Variable", "Space Grotesk", "sans-serif"],
        ui: ["ABC Oracle Variable", "Space Grotesk", "sans-serif"],
        serif: ["Ivory LL", "Spectral", "serif"],
        mono: ["ABC Oracle Mono", "Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
