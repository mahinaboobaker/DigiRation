/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        primary: "#006B3F",
        secondary: "#0F2C59",

        yellowCard: "#F59E0B",
        pinkCard: "#E11D48",
        blueCard: "#2563EB",
        whiteCard: "#F8FAFC",

        success: "#16A34A",
        warning: "#F59E0B",
        danger: "#DC2626",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },

      boxShadow: {
        glass: "0 10px 30px rgba(0,0,0,0.08)",
        card: "0 12px 25px rgba(0,0,0,0.12)",
      },

      backgroundImage: {
        "gov-gradient":
          "linear-gradient(135deg,#006B3F,#0F2C59)",
      },
    },
  },

  plugins: [],
};