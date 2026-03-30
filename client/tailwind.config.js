/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#1a1a2e',
        darker: '#0f0f1a',
        primary: '#ff6b6b',
        secondary: '#4ecdc4',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'wave': 'wave 0.5s ease-in-out',
        'glitch': 'glitch 3s infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(20deg)' },
          '75%': { transform: 'rotate(-20deg)' },
        },
        glitch: {
          '0%, 100%': { transform: 'skew(0deg, 0deg)' },
          '95%': { transform: 'skew(0deg, 0deg)' },
          '96%': { transform: 'skew(50deg, 0deg)' },
          '97%': { transform: 'skew(0deg, 0deg)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}