/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f5ff',
          100: '#e0ebff',
          200: '#c7d8fe',
          300: '#a5bbfc',
          400: '#8196f8',
          500: '#5F80FF',
          600: '#4C64CC',
          700: '#3a4d99',
          800: '#293666',
          900: '#182033',
        },
      },
      fontFamily: {
        sans: ['Mulish', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

