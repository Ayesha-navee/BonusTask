/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        darkroom: {
          bg: "#1A1410",
          "bg-deep": "#211A14",
          surface: "#2A2018",
        },
        safelight: {
          DEFAULT: "#C8553D",
          warm: "#B8472E",
        },
        amber: {
          accent: "#D9A35C",
        },
        cream: {
          text: "#F0E8DD",
          border: "#F5EDE3",
          day: "#F5EDE3",
        },
        muted: {
          warm: "#8A7A6A",
        },
        charcoal: {
          day: "#2A2018",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderColor: {
        warm: "rgba(216, 163, 92, 0.15)",
      },
      boxShadow: {
        tray: "inset 0 2px 8px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(216, 163, 92, 0.06)",
        "tray-light": "inset 0 2px 6px rgba(42, 32, 24, 0.08), inset 0 1px 0 rgba(216, 163, 92, 0.12)",
      },
    },
  },
  plugins: [],
};
