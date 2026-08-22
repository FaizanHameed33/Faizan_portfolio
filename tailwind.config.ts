import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--ink)",
        foreground: "var(--text)",
        muted: "var(--surface-alt)",
        "muted-foreground": "var(--muted)",
        card: "var(--surface)",
        "card-alt": "var(--surface-alt)",
        "card-foreground": "var(--text)",
        border: "var(--border)",
        accent: {
          DEFAULT: "var(--mint)",
          foreground: "#08110F",
          dim: "rgba(79,227,193,0.14)",
        },
        amber: {
          DEFAULT: "var(--amber)",
          foreground: "#2B1B04",
          dim: "rgba(245,169,78,0.14)",
        },
      },
      fontFamily: {
        heading: ["var(--font-jetbrains-mono)", "monospace"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        blink: "blink 1s step-end infinite",
        "pulse-ring": "pulseRing 1.8s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "50%": { opacity: "0" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(79,227,193,0.55)" },
          "70%": { boxShadow: "0 0 0 10px rgba(79,227,193,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(79,227,193,0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
