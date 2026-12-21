/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './public/naksh-home.js',
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          950: '#0A0612',
          900: '#110D1E',
          800: '#1A1430',
          700: '#261D45',
        },
        // Homepage palette (Gemini design, 21 Dec 2026)
        obsidian: '#0D4A52',
        charcoal: '#135B64',
        slateDeep: '#1A6E78',
        ivory: '#FDF8EF',
        ivorySoft: '#F6EDE0',
        sand: '#E4D5BC',
        goldLight: '#F3C778',
        goldDark: '#9A6E20',
        sacredGold: '#C9A84C',
        ink: '#0D3B42',
        muted: '#3F6268',
        gold: {
          DEFAULT: '#E07B2A',
          300: '#F0D080',
          400: '#E8C055',
          500: '#D4A820',
          600: '#B8900A',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        rose: {
          400: '#FB7185',
          500: '#F43F5E',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'cosmic-gradient': 'radial-gradient(ellipse at top, #261D45 0%, #0A0612 70%)',
        'gold-shimmer': 'linear-gradient(135deg, #D4A820 0%, #F0D080 50%, #D4A820 100%)',
      },
    },
  },
  plugins: [],
};
