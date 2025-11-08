/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0A0E1A',
        'brand-light-dark': '#10182C',
        'brand-text': '#E1E7F5',
        'brand-text-secondary': '#8899BB',
        'brand-accent': '#25f5f1',
        'brand-accent-hover': '#9afcfb',
      }
    },
  },
  plugins:[],
}

