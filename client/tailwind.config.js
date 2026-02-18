/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        railway: {
          blue: '#003580',
          lightblue: '#0056b3',
          orange: '#FF6B00',
          lightorange: '#FF8C38',
          gold: '#C8A951',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
