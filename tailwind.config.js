/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'space-dark': '#0a0a0f',
        'space-blue': '#1a1a2e',
        'star-yellow': '#ffd700',
        'constellation': '#4a90e2',
        'planet-mars': '#cd5c5c',
        'planet-venus': '#ffc649',
        'planet-jupiter': '#d2691e',
        'night-red': '#ff4444'
      },
      animation: {
        'twinkle': 'twinkle 2s ease-in-out infinite alternate',
        'orbit': 'orbit 20s linear infinite',
        'float': 'float 3s ease-in-out infinite'
      },
      keyframes: {
        twinkle: {
          '0%': { opacity: '0.3', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1.2)' }
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}
