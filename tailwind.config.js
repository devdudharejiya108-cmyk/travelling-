/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF8F3",
        cream: "#F3ECE0",
        navy: { DEFAULT: "#0F2A43", light: "#1B3F5E", dark: "#091C2E" },
        gold: { DEFAULT: "#C9A24B", light: "#E2C27D", dark: "#A8832F" },
        terracotta: "#B8654A",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxe: "0 20px 60px -20px rgba(15,42,67,0.35)",
        soft: "0 10px 30px -10px rgba(15,42,67,0.18)",
      },
      keyframes: {
        fadeup: {
          "0%": { opacity: "0", transform: "translateY(26px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        progress: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        slowzoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        fadeup: "fadeup 0.9s ease-out both",
        progress: "progress 6.5s linear forwards",
        float: "float 6s ease-in-out infinite",
        slowzoom: "slowzoom 18s ease-in-out infinite alternate",
        marquee: "marquee 35s linear infinite",
      },
    },
  },
  plugins: [],
};