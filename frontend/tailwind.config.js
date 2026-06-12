/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0F172A',
        foreground: '#F8FAFC',
        primary: '#3B82F6',
        secondary: '#10B981',
        card: '#111827',
      },
    },
  },
  plugins: [],
}