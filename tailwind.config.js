/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: "#F8FAFC",
        surface: "#FFFFFF",
        ink: "#0F172A",
        muted: "#475569",
        "muted-surface": "#334155",
        rule: "#E2E8F0",
        "control-border": "#64748B",
        accent: "#1D4ED8",
        "accent-hover": "#1E40AF",
        "accent-fill": "#1D4ED8",
        "accent-fill-hover": "#1E40AF",
        "paper-dark": "#0B0D12",
        "surface-dark": "#13161E",
        "ink-dark": "#F1F5F9",
        "muted-dark": "#94A3B8",
        "rule-dark": "#242936",
        "control-border-dark": "#64748B",
        "accent-dark": "#60A5FA",
        "accent-dark-hover": "#93C5FD",
        "accent-fill-dark": "#2563EB",
        "accent-fill-dark-hover": "#1D4ED8",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
