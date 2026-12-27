/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        quran: ['Amiri', 'serif'],
        ui: ['Cairo', 'Tajawal', 'sans-serif'],
      },
      colors: {
        night: {
          950: '#0d0703',
          900: '#1c0f05',
          800: '#2a1a0b',
          700: '#3d2812',
        },
        ember: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        gold: {
          200: '#f7e7b4',
          300: '#eed688',
          400: '#dfb95c',
          500: '#c9a03c',
        },
        cream: {
          100: '#fdf8ec',
          200: '#f6ecd4',
          300: '#ead9b5',
        },
        rug: {
          500: '#7c2d12',
          600: '#671e0c',
          700: '#521708',
          800: '#401206',
        },
      },
      keyframes: {
        'flame-flicker': {
          '0%, 100%': { transform: 'scale(1) skewX(0deg)', opacity: '1' },
          '25%': { transform: 'scale(1.06, 0.94) skewX(-2deg)', opacity: '0.92' },
          '50%': { transform: 'scale(0.94, 1.08) skewX(2deg)', opacity: '1' },
          '75%': { transform: 'scale(1.04, 0.97) skewX(-1deg)', opacity: '0.95' },
        },
        'spark-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.9' },
          '100%': { transform: 'translateY(-46px) scale(0.2)', opacity: '0' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.07)' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '1' },
        },
        'wave-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.9' },
          '100%': { transform: 'scale(1.45)', opacity: '0' },
        },
        'wave-bar': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'rise-in': {
          '0%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'sheet-up': {
          '0%': { transform: 'translateY(48px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        'flame-flicker': 'flame-flicker 1.6s ease-in-out infinite',
        'spark-rise': 'spark-rise 2.2s ease-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        twinkle: 'twinkle 3.5s ease-in-out infinite',
        'wave-ring': 'wave-ring 1.6s ease-out infinite',
        'wave-bar': 'wave-bar 0.9s ease-in-out infinite',
        'rise-in': 'rise-in 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'sheet-up': 'sheet-up 0.45s cubic-bezier(0.2, 0.9, 0.3, 1) both',
        'float-slow': 'float-slow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
