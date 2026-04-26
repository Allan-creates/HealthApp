/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aura: {
          black: "#101010",
          slate: "#707070",
          gold: "#D4AF37",
          ink: "#F5F1E8",
          cloud: "rgba(255,255,255,0.08)",
        },
      },
      boxShadow: {
        aura: "0 20px 80px rgba(0, 0, 0, 0.45)",
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 18px 60px rgba(212, 175, 55, 0.12)",
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
