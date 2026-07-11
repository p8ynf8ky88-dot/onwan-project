/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0B2345",
          "primary-light": "#15366b",
          secondary: "#10B8D4",
          bg: "#FAFBFC",
          accent: "#EAF9FC",
        },
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.5rem",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
