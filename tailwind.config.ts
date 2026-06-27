import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F1115",
        bone: "#F5F1EA",
        sand: "#E8DFCB",
        moss: "#3A4A3F",
        ember: "#C2613A",
        clay: "#9A2436",
        mist: "#E4E1DA"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      letterSpacing: {
        tightest: "-0.04em"
      }
    }
  },
  plugins: []
};
export default config;