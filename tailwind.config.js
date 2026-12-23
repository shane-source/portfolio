/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  // Dark mode switches on when an element has the "theme-dark" class (the home page pull cord sets it).
  darkMode: ["selector", ".theme-dark"],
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
        // Colours that change with the light/dark theme (values live in globals.css).
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        // "serif" is kept as the class name used across the site, but it now maps to the display font.
        serif: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        hand: ["var(--font-hand)", "cursive"],
      },
      keyframes: {
        flipin: {
          from: { transform: "rotateX(-95deg)", opacity: "0.2" },
          to: { transform: "rotateX(0deg)", opacity: "1" },
        },
        pageflip: {
          from: { transform: "rotateX(0deg)", opacity: "1" },
          to: { transform: "rotateX(-170deg)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)", opacity: "0.25" },
          "50%": { transform: "translate3d(var(--dx), var(--dy), 0)", opacity: "0.8" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadein: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        tug: {
          "0%": { transform: "translateY(0)" },
          "35%": { transform: "translateY(26px)" },
          "100%": { transform: "translateY(0)" },
        },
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
        flipin: "flipin 0.7s cubic-bezier(.2,.8,.2,1) both",
        pageflip: "pageflip 0.75s cubic-bezier(.5,0,.6,1) both",
        drift: "drift 9s ease-in-out infinite",
        fadein: "fadein 0.6s ease-out both",
        marquee: "marquee 40s linear infinite",
        tug: "tug 0.6s cubic-bezier(.3,1.6,.5,1)",
        stepin: "stepin 0.6s ease-out both",
        grow: "grow 2.4s ease-out 0.3s both",
        floaty: "floaty 6s ease-in-out infinite",
        rise: "rise 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
