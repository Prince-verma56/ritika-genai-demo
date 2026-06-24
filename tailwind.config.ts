import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        card: "var(--card)",
        border: "var(--border)",
        primary: "#2563EB",
        secondary: "#14B8A6",
        success: "#3FB950",
        warning: "#D29922",
        error: "#F85149",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        "primary-foreground": "#FFFFFF"
      },
      borderRadius: {
        card: "20px"
      },
      fontFamily: {
        heading: ["Space Grotesk", "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      boxShadow: {
        panel: "0 24px 80px rgba(0,0,0,0.24)"
      }
    }
  },
  plugins: []
};

export default config;
