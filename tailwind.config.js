/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0a',
          800: '#1a1a1a',
          700: '#242424',
          600: '#2e2e2e',
        },
        cyan: {
          400: '#00d4aa',
          500: '#00b594',
          600: '#009b7d'
        },
        orange: {
          400: '#ff8055',
          500: '#ff6b35',
          600: '#e55a27'
        },
        purple: {
          500: '#9d4edd',
          600: '#8b3fc7'
        }
      },
      fontFamily: {
        'mono': ['Space Mono', 'monospace'],
        'serif': ['Libre Baskerville', 'serif']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}