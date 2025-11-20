/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#F3BA2F',
          green: '#22C55E'
        }
      }
    }
  },
  plugins: []
}