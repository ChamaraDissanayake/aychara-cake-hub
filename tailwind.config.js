/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fdf5f6',
          100: '#fbe9ec',
          200: '#f6d2d9',
          300: '#eeadb9',
          400: '#e28497',
          500: '#d5617a',
          600: '#bd4a63',
          700: '#9d3a51',
          800: '#823346',
          900: '#6e2f3f',
        },
        cream: {
          50: '#fefbf5',
          100: '#fdf5e7',
          200: '#fae8cd',
          300: '#f5d5a7',
          400: '#efbc76',
        },
        gold: {
          300: '#e6cf9a',
          400: '#d9b968',
          500: '#c9a24d',
          600: '#a98335',
        },
        cocoa: {
          800: '#4a2c33',
          900: '#38202a',
          950: '#2a161f',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
