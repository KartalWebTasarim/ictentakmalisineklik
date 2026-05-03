import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f8ef',
          100: '#d8edd6',
          200: '#b4d9b1',
          DEFAULT: '#83bd81',
          400: '#6aaa68',
          500: '#5a9358',
          600: '#4a7c49',
          700: '#3b6339',
          800: '#2d4e2c',
          900: '#1e3520',
        },
        secondary: {
          50: '#f4f6f8',
          100: '#e4e8ed',
          200: '#c8d0da',
          300: '#a0adb9',
          DEFAULT: '#404e5e',
          500: '#374452',
          600: '#2d3847',
          700: '#232c38',
          800: '#1a2129',
          900: '#11161c',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
