/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["'Noto Sans Arabic'", "sans-serif"],
        sans: ["'Roboto'", "sans-serif"], // للإنجليزي
      },
    },
  },
  plugins: [],
};
