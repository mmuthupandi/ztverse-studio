import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A12",
        surface: "#12121C",
        surface2: "#151522",
        border: "rgba(255,255,255,0.07)",
        muted: "#8C8AA0",
        ink: "#F4F3FA",
        violet: "#7C6BFF",
        violetDeep: "#5B4CE0",
        cyan: "#29F1D9",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatGlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        floatGlow: "floatGlow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
