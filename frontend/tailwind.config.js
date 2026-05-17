/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',   // 👈 REQUIRED for manual toggle
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        purple: {
          900: '#34117E',
          800: '#491AB1',
          700: '#6631DB',
          600: '#7B45F0',
          500: '#A981FF',
          400: '#B796FE',
          300: '#D0BCFC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};