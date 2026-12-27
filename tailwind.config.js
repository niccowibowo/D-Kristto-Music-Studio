/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#54232D',
        cream: '#F4EBDD',
        orange: '#C87543',
        charcoal: '#202020',
        gold: '#C5A46D',
      },
      fontFamily: {
        'serif-display': ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};