/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ng: {
          50: "#eef8f2",
          100: "#d4eedd",
          200: "#a8dcbd",
          300: "#6fc496",
          400: "#3aa86f",
          500: "#008751",
          600: "#006b41",
          700: "#0a4d32",
          800: "#0c3d24",
          900: "#062411",
          950: "#03150a",
        },
        gold: {
          DEFAULT: "#e8d54a",
          muted: "#c4b43a",
        },
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px rgba(0, 0, 0, 0.18)",
      },
    },
  },
  plugins: [
    function lightVariant({ addVariant }) {
      addVariant("light", ".light &");
    },
  ],
};
