/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#001A33', // Deep Navy Blue
          gold: '#C5A022', // Rich Gold
          lightGold: '#F9F1D8', // Light Gold for backgrounds
        }
      }

    },
  },
  plugins: [],
}
