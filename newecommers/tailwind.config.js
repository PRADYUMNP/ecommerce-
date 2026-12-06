/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
    "./src/data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        pageBg: "#EBEBEB",
        footerBg: "#F4F4F4",
        footerBar: "#CDCDCD",
        headingSlate: "#4E5761",
        bodyGray: "#5A626A",
        mutedGray: "#7F7F7F",
      },
      fontFamily: {
        sans: ["Jost", "Futura", "Century Gothic", "sans-serif"],
      },
    },
  },
  plugins: [],
};
