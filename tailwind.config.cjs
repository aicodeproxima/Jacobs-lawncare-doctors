/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}', './src/views/**/*.{js,ts,jsx,tsx}', './src/components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0B3A2E',
        'forest-dark': '#082a21',
        'forest-light': '#145544',
        sage: '#F4F7F5',
        gold: '#D9A84A',
        'gold-light': '#E8C878',
        'gold-dark': '#B8933F',
        cream: '#F6F7F5',
        'gray-dark': '#1a1a1a',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
