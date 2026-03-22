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
          50: '#fff0f9',
          100: '#ffe0f3',
          200: '#ffc1e8',
          300: '#ff93d3',
          400: '#ff55b5',
          500: '#ff2897',
          600: '#f00078',
          700: '#cc005f',
          800: '#a8004e',
          900: '#8c0043',
        },
        secondary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#b9e6fe',
          300: '#7cd4fd',
          400: '#36bffa',
          500: '#0ca5e9',
          600: '#0284c7',
          700: '#036aa1',
          800: '#075985',
          900: '#0c4a6e',
        },
        fun: {
          yellow: '#FFE135',
          orange: '#FF6B35',
          purple: '#8B5CF6',
          mint: '#34D399',
          coral: '#FF6B6B',
          teal: '#14B8A6',
        },
      },
      fontFamily: {
        display: ['"Fredoka One"', 'cursive'],
        body: ['"Nunito"', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
