import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0D1B2A",
          deep:    "#080f1c",
          mid:     "#0f2035",
        },
        gold: {
          DEFAULT: "#E9C46A",
          light:   "#f5d68a",
          dark:    "#b8953e",
        },
        off: "#ede8df",
      },
      fontFamily: {
        serif: ["Georgia", "'Times New Roman'", "serif"],
        sans:  [
          "-apple-system", "BlinkMacSystemFont", "'Helvetica Neue'",
          "Helvetica", "Arial", "sans-serif",
        ],
      },
      animation: {
        "node-glow":  "nodeGlow 3s ease-in-out infinite",
        "node-glow2": "nodeGlow2 4s ease-in-out infinite",
        "edge-drift": "edgeDrift 6s linear infinite",
        "star-twinkle":"starTwinkle 4s ease-in-out infinite",
        "fade-up":    "fadeUp 0.8s ease forwards",
        "breathe":    "breathe 6s ease-in-out infinite",
      },
      keyframes: {
        nodeGlow: {
          "0%,100%": { opacity: "0.45" },
          "50%":     { opacity: "1" },
        },
        nodeGlow2: {
          "0%,100%": { opacity: "0.25" },
          "50%":     { opacity: "0.75" },
        },
        edgeDrift: {
          "0%":   { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-100" },
        },
        starTwinkle: {
          "0%,100%": { opacity: "0.12" },
          "50%":     { opacity: "0.55" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%,100%": { opacity: "0.04", transform: "scale(1)" },
          "50%":     { opacity: "0.09", transform: "scale(1.06)" },
        },
      },
      transitionTimingFunction: {
        "ease-out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
