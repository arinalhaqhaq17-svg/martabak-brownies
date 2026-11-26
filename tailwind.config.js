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
          dark: '#3B2118',     // Deep dark brownie chocolate
          cocoa: '#6B3E2E',    // Rich cocoa brown
          caramel: '#C58B4E',  // Warm caramel gold
          cream: '#FFF5E8',    // Warm soft cream background
          white: '#FFFFFF',
          accent: '#E67E22',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
