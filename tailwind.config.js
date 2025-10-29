/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#d6e0fd',
          300: '#b3c5fb',
          400: '#8a9ff8',
          500: '#667eea',
          600: '#5568d3',
          700: '#4553b8',
          800: '#3a4494',
          900: '#333b77',
        },
        secondary: {
          500: '#764ba2',
          600: '#6a4391',
          700: '#5d3a80',
        }
      },
    },
  },
  plugins: [],
}
