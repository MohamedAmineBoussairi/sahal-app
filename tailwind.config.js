/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sahal-green': '#B5E831',
        'sahal-yellow': '#F5F76C',
        'sahal-yellow-dark': '#E8D831',
      }
    },
  },
  plugins: [],
}