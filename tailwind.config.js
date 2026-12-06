/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f0f7f0',
          100: '#d8ead8',
          200: '#b3d4b3',
          300: '#85ba85',
          400: '#5a9e5a',
          500: '#3d843d',
          600: '#2d6b2d',
          700: '#245524',
          800: '#1e431e',
          900: '#193819',
        },
        lavender: {
          50: '#f5f0ff',
          100: '#ede0ff',
          200: '#d8bfff',
          300: '#bf95ff',
          400: '#a46bff',
          500: '#8b46ff',
          600: '#7320f5',
          700: '#5f15d1',
          800: '#4e12aa',
          900: '#40108a',
        },
        cream: {
          50: '#fffef5',
          100: '#fffde0',
          200: '#fffab8',
          300: '#fff685',
          400: '#ffee48',
          500: '#ffe21a',
          600: '#d4b800',
          700: '#a98d00',
          800: '#8a7000',
          900: '#725c04',
        },
        peach: {
          50: '#fff5f0',
          100: '#ffe8dc',
          200: '#ffd0b8',
          300: '#ffb08a',
          400: '#ff865a',
          500: '#ff6530',
          600: '#f04515',
          700: '#c8330f',
          800: '#a02c14',
          900: '#832917',
        },
        garden: {
          soil: '#8B6914',
          grass: '#4a7c59',
          path: '#c8a97a',
          water: '#7ec8e3',
          wood: '#a0714f',
        }
      },
      fontFamily: {
        display: ['"Fredoka One"', 'cursive'],
        body: ['"Nunito"', 'sans-serif'],
      },
      animation: {
        'grow': 'grow 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'sway': 'sway 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'sparkle': 'sparkle 1s ease-out forwards',
        'fadeIn': 'fadeIn 0.3s ease-out',
        'slideUp': 'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'celebrate': 'celebrate 0.6s ease-out',
        'drop-water': 'dropWater 1s ease-in-out',
      },
      keyframes: {
        grow: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '80%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        sparkle: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1.5) rotate(180deg)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-10deg)' },
          '75%': { transform: 'rotate(10deg)' },
        },
        celebrate: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.3) rotate(-5deg)' },
          '60%': { transform: 'scale(0.95) rotate(3deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        dropWater: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(10px)', opacity: '0' },
        },
      },
      backgroundImage: {
        'garden-gradient': 'linear-gradient(180deg, #87CEEB 0%, #c8e6c9 60%, #a5d6a7 100%)',
        'sky-gradient': 'linear-gradient(180deg, #bde0ff 0%, #e8f4f8 100%)',
        'soil-gradient': 'linear-gradient(180deg, #8B6914 0%, #6b4f10 100%)',
      }
    },
  },
  plugins: [],
}
