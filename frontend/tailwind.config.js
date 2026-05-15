/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#01696f', hover: '#0c4e54' },
        surface: '#f7f6f2',
        pass: '#437a22',
        fail: '#a12c7b',
        atrisk: '#da7101',
        autofail: '#a13544',
      },
      fontFamily: {
        sans: ['Work Sans', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
      }
    },
  },
  plugins: [],
}
