/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070D14',
          900: '#0A1420',
          800: '#101C2B',
          700: '#182839',
          600: '#243447',
        },
        paper: {
          50: '#F7F9F8',
          100: '#F1F4F2',
          200: '#E4E9E6',
        },
        jade: {
          400: '#2BBE8F',
          500: '#12896F',
          600: '#0E6E59',
          700: '#0B5747',
        },
        brass: {
          400: '#D4AC5C',
          500: '#B98D3E',
          600: '#8F6C2C',
        },
        loss: {
          500: '#C1443A',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(10, 20, 32, 0.24)',
        soft: '0 2px 24px 0 rgba(10, 20, 32, 0.08)',
      },
      backgroundImage: {
        'ledger-gradient': 'linear-gradient(135deg, #0A1420 0%, #101C2B 45%, #0B5747 100%)',
        'paper-gradient': 'linear-gradient(135deg, #F7F9F8 0%, #F1F4F2 60%, #E4E9E6 100%)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
