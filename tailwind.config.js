/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#030303',
        surface: '#0A0A0A',
        neon: '#E000FF',   /* Magenta Master */
        cyan: '#06B6D4',   /* Innovation */
        acid: '#CCFF00',   /* AI Lab */
        orange: '#F97316', /* Academy */
        border: 'rgba(255, 255, 255, 0.12)'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      cursor: {
        'crosshair': 'crosshair',
      }
    },
  },
  plugins: [],
}