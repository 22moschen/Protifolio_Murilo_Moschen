/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0070f3",
        dark: "#0a0a0a",
        card: "rgba(255, 255, 255, 0.03)",
        border: "rgba(255, 255, 255, 0.1)",
      },
      animation: {
        glow: "glow 3s infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(0, 112, 243, 0.2)" },
          "100%": { boxShadow: "0 0 20px rgba(0, 112, 243, 0.6)" },
        },
      },
    },
  },
  plugins: [],
}
