import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F8FAFC",
        surface: "#FFFFFF",
        primary: "#1E7BF6",
        secondary: "#5E7F6E",
        accent: "#A8C3B0",
        border: "#E2E8F0",
        muted: "#6B7280",
        ink: "#24313D",
        violet: "#7C6BFF",
        violetDeep: "#5B4CE0",
        cyan: "#29F1D9",
      },
      fontFamily: {
        display: ["var(--font-inter)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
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
