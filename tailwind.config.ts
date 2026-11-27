import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "ui-sans-serif", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      colors: {
        canvas: "rgb(var(--bg-canvas-rgb) / <alpha-value>)",
        surface: "rgb(var(--bg-surface-rgb) / <alpha-value>)",
        "surface-elevated": "rgb(var(--bg-elevated-rgb) / <alpha-value>)",
        chrome: "rgb(var(--bg-chrome-rgb) / <alpha-value>)",
        hairline: "rgb(var(--hairline-rgb) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--ink-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--ink-secondary-rgb) / <alpha-value>)",
          muted: "rgb(var(--ink-muted-rgb) / <alpha-value>)"
        },
        accent: {
          DEFAULT: "rgb(var(--accent-warm-rgb) / <alpha-value>)",
          soft: "rgb(var(--accent-warm-soft-rgb) / <alpha-value>)",
          deep: "rgb(var(--accent-warm-deep-rgb) / <alpha-value>)"
        },
        tealx: {
          DEFAULT: "rgb(var(--accent-teal-rgb) / <alpha-value>)",
          soft: "rgb(var(--accent-teal-soft-rgb) / <alpha-value>)"
        }
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        warm: "0 12px 34px -10px rgba(249, 115, 22, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
