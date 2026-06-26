/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Shared ramp colors
        ramp: {
          50: "var(--ramp-50)",
          200: "var(--ramp-200)",
          400: "var(--ramp-400)",
          600: "var(--ramp-600)",
          900: "var(--ramp-900)",
        },
        // Mapped theme tokens
        base: "var(--bg-base)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-elevated)",
        sidebar: "var(--bg-sidebar)",
        subtle: "var(--border-subtle)",
        default: "var(--border-default)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          contrast: "var(--accent-contrast)",
        },
        "canvas-bg": "var(--canvas-bg)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
