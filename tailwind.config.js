/** @type {import('tailwindcss').Config} */

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      display: ['Open Sans', 'sans-serif'],
      body: ['Open Sans', 'sans-serif'],
    },
    extend: {
      colors: {
        'main-bg': 'var(--main-bg)',
        'main-dark-bg': 'var(--main-dark-bg)',
        'secondary-dark-bg': 'var(--secondary-dark-bg)',
        'light-gray': 'var(--light-gray)',
        'half-transparent': 'var(--half-transparent)',
        'light-blue': 'var(--light-blue)',
      },
      fontSize: {
        14: '14px',
      },
      borderWidth: {
        1: '1px',
      },
      borderColor: {
        DEFAULT: 'rgba(0, 0, 0, 0.1)',
      },
      width: {
        400: '400px',
        760: '760px',
        780: '780px',
        800: '800px',
        1000: '1000px',
        1200: '1200px',
        1400: '1400px',
      },
      height: {
        80: '80px',
      },
      minHeight: {
        590: '590px',
      },
      backgroundImage: {
        'hero-pattern': "var(--hero-pattern)",
      },
    },
  },
  plugins: [],
};
