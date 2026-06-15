/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#3D0C11',
        dark: '#1C0A05',
        gold: '#D4AF37',
        'gold-lt': '#F0C04A',
        cream: '#F5EDD8',
        offwhite: '#FAF6EE',
        'text-dark': '#2A1005',
        'text-mid': '#5C3A1E',
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "'Playfair Display'", 'Georgia', 'serif'],
        script: ["'Great Vibes'", 'cursive'],
        sans: ["'Lato'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}
