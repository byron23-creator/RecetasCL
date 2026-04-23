/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      },
      colors: {
        'clinica-teal': '#2a7a7a',
        'clinica-red': '#cc2222',
        'clinica-pink': '#d4547a',
        'clinica-blue': '#3a5a8a',
      },
    },
  },
  plugins: [],
}
