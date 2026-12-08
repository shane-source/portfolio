/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F1419",
        paper: "#F4F6F8",
        brand: {
          DEFAULT: "#8A5F2E",
          dark: "#6B4822",
          light: "#F4ECE2",
        },
        gold: "#C9A06F",
        signal: "#FFB400",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        // "serif" is kept as the class name used across the site, but it now maps to the display font.
        serif: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      keyframes: {
        stepin: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        grow: {
          from: { transform: "scaleY(0)" },
          to: { transform: "scaleY(1)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        stepin: "stepin 0.6s ease-out both",
        grow: "grow 2.4s ease-out 0.3s both",
        floaty: "floaty 6s ease-in-out infinite",
        rise: "rise 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
