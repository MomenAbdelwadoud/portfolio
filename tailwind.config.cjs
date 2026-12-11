/** Tailwind is only used by the /archive page (the previous portfolio). */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/archive/**/*.{js,ts,jsx,tsx}", "./src/pages/archive.astro"],
  theme: {
    extend: {
      colors: {
        background: "#101010",
        primary: "#7CEBFF",
        secondary: "#B5F4FF",
      },
      animation: {
        spin: "spin 8s linear infinite",
      },
    },
  },
  plugins: [],
};
