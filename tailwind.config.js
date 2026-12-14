/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        midnight: '#0B1120', // Fondo base
        navy: '#111827',     // Superficies / Cards
        surface: '#1E293B',  // Hover / Cards secundarias
      },
    },
  },
  plugins: [],
};