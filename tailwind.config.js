/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070C16',
          900: '#0A111F',
          850: '#0D1527',
          800: '#131F37',
          700: '#1A2946',
          600: '#23375C',
        },
        charcoal: {
          900: '#12161F',
          800: '#1B2437',
          700: '#263147',
          600: '#34425E',
        },
        concrete: {
          100: '#F4F6F9',
          200: '#E4E8F0',
          300: '#CBD2DF',
          400: '#9CA7BA',
          500: '#6E7B91',
          600: '#4A5568',
        },
        amber: {
          500: '#FF6B00',
          600: '#E65C00',
          700: '#C44D00',
        }
      },
      fontFamily: {
        sans: ['"Mooli"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Mooli"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em',
      },
      aspectRatio: {
        '21/9': '21 / 9',
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 0H0V60H60V0ZM1 1H59V59H1V1Z' fill='%23ffffff' fill-opacity='0.02'/%3E%3C/svg%3E\")",
        'blueprint-grid': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0H0V40H40V0ZM1 1H39V39H1V1Z' fill='%23FF6B00' fill-opacity='0.03'/%3E%3Cpath d='M20 0V40M0 20H40' stroke='%23ffffff' stroke-opacity='0.02' stroke-width='0.5'/%3E%3C/svg%3E\")",
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
