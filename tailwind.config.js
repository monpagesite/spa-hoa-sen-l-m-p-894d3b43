/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C89B7B',
        secondary: '#8B7355',
        accent: '#D4A574',
        background: '#FAF7F2',
        surface: '#F0EBE3',
        text: '#2C2416',
        'text-muted': '#6B5D4F',
        border: '#E5DFD4',
        white: '#FFFFFF',
        success: '#7C9473',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Lora', 'serif'],
        ui: ['Montserrat', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.02em',
        widest: '0.2em',
      },
      borderRadius: {
        '3xl': '24px',
        '2xl': '16px',
        'xl': '12px',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(44, 36, 22, 0.08)',
        'card-hover': '0 12px 40px rgba(44, 36, 22, 0.14)',
      },
    },
  },
  plugins: [],
}
