/** @type {import('tailwindcss').Config} */
module.exports = {
darkMode: 'class',
  content: [
    "./src/**/*.{html,ts}", // important for Angular
    ],
    safelist: [
    'w-64',
    'w-20',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
