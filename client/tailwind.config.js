/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"]
      },
      colors: {
        primary: "#2D1B69",
        secondary: "#4A90E2"
      }
    }
  },
  plugins: []
}
