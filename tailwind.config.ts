import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ——— Tokens originales del sistema de diseño (usados por dashboard) ———
        cream: "var(--milpa-cream)",
        card: "var(--milpa-card)",
        ink: "var(--milpa-ink)",
        "ink-soft": "var(--milpa-ink-soft)",
        terracotta: {
          DEFAULT: "var(--milpa-terracotta)",
          dark: "var(--milpa-terracotta-dark)",
        },
        olive: "var(--milpa-olive)",
        line: "var(--milpa-line)",

        // ——— Tokens nuevos para /menu público ———
        surface: "#faf9f7",
        "ink-muted": "#78716c",
        separator: "#e7e5e0",
        "brand-primary": "var(--brand-primary)",
        "brand-accent": "var(--brand-accent)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
