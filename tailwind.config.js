/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        primary: ['"Boldonse"', "sans-serif"],
        secondary: ['"Bodoni Moda"', "serif"],
        heading: ['"Instrument Serif"', "serif"],
        body: ['"Barlow"', "sans-serif"],
        michroma: ['"Michroma"', "sans-serif"],
      },
      colors: {
        primary: "#e0e0e0",
      },
    },
  },
  plugins: [],
};
