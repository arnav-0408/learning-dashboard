import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // backgrounds
        "bg-void":    "#06080c",
        "bg-card":    "#0b0f18",
        "bg-raised":  "#0f1520",
        "bg-hover":   "#141c2e",
        "bd-subtle":  "#1a2236",
        // accents
        "c-cyan":     "#00d4ff",
        "c-violet":   "#8b5cf6",
        "c-emerald":  "#10b981",
        "c-amber":    "#f59e0b",
        "c-rose":     "#f43f5e",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body:    ["DM Sans", "sans-serif"],
        mono:    ["JetBrains Mono", "monospace"],
      },
      gridTemplateColumns: {
        bento: "repeat(12, 1fr)",
      },
      keyframes: {
        shimmer: {
          "0%":   { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.5" },
          "50%":      { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 1.8s linear infinite",
        breathe: "breathe 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
