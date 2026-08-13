/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidra: {
          green: {
            DEFAULT: '#123C36',
            light: '#1B4E47',
            dark: '#0C2824',
            subtle: '#E8F0EE'
          },
          sand: {
            DEFAULT: '#D8C3A5',
            light: '#F5EFE6',
            dark: '#B89B72',
            subtle: '#FAF7F2'
          },
          pearl: '#F8F7F3',
          charcoal: {
            DEFAULT: '#1D2422',
            light: '#323E3A',
            muted: '#63706B'
          },
          sage: {
            DEFAULT: '#7F9A8D',
            light: '#D3DFD9',
            dark: '#587366'
          },
          burgundy: {
            DEFAULT: '#7A263A',
            light: '#9E3850',
            dark: '#571827'
          }
        }
      },
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', '"Tajawal"', 'sans-serif'],
        english: ['"Manrope"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif']
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(18, 60, 54, 0.08)',
        'luxury-hover': '0 20px 40px -15px rgba(18, 60, 54, 0.15)',
        'glass': '0 8px 32px 0 rgba(18, 60, 54, 0.06)'
      }
    },
  },
  plugins: [],
}
