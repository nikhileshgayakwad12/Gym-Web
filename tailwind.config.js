/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: '#030303',
          dark: '#0B0B0D',
          charcoal: '#121215',
          card: '#18181C',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        neon: {
          green: {
            DEFAULT: '#39FF14',
            dark: '#1e9e05',
            glow: 'rgba(57, 255, 20, 0.15)',
          },
          orange: {
            DEFAULT: '#FF5F1F',
            dark: '#cc430e',
            glow: 'rgba(255, 95, 31, 0.15)',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'neon-green-glow': '0 0 20px rgba(57, 255, 20, 0.35)',
        'neon-orange-glow': '0 0 20px rgba(255, 95, 31, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
