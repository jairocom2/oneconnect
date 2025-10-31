/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        'brand-deep-blue': '#021C3C',
        'brand-intelligent-purple': '#7C4DFF',
        'brand-neon-blue': '#0AE0FF',
        'brand-positive-green': '#22c55e',
        'brand-dark-green': '#14532d', // Equivalent to green-800
      },
      keyframes: {
        glow: {
          '0%, 100%': { textShadow: '0 0 5px #0AE0FF, 0 0 10px #0AE0FF, 0 0 15px #0AE0FF' },
          '50%': { textShadow: '0 0 10px #0AE0FF, 0 0 20px #0AE0FF, 0 0 30px #0AE0FF' },
        },
         pulsate: {
          '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 5px #0AE0FF)' },
          '50%': { transform: 'scale(1.05)', filter: 'drop-shadow(0 0 15px #0AE0FF)' },
        },
        'swipe-out-right': {
          '0%': { transform: 'translateX(0) rotate(0)', opacity: 1 },
          '100%': { transform: 'translateX(500px) rotate(30deg)', opacity: 0 },
        },
        'swipe-out-left': {
          '0%': { transform: 'translateX(0) rotate(0)', opacity: 1 },
          '100%': { transform: 'translateX(-500px) rotate(-30deg)', opacity: 0 },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.9)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        'match-celebrate': {
            '0%': { transform: 'scale(0.5)', opacity: 0 },
            '50%': { transform: 'scale(1.1)', opacity: 1 },
            '100%': { transform: 'scale(1)', opacity: 1 },
        }
      },
      animation: {
        glow: 'glow 3s ease-in-out infinite',
        pulsate: 'pulsate 2.5s ease-in-out infinite',
        'swipe-out-right': 'swipe-out-right 0.5s ease-out forwards',
        'swipe-out-left': 'swipe-out-left 0.5s ease-out forwards',
        'pop-in': 'pop-in 0.3s ease-out forwards',
        'match-celebrate': 'match-celebrate 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}
