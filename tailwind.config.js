/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'metro-blue': '#1E3A8A',
        'metro-orange': '#FF6B35',
        'winter-white': '#FFFFFF',
        'autumn-orange': '#F59E0B',
        'spring-green': '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-heart': 'pulse-heart 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-ant': 'float-ant 3s ease-in-out infinite',
        'weather-change': 'weather-change 5s ease-in-out infinite',
      },
      keyframes: {
        'pulse-heart': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.1)', opacity: '0.8' },
        },
        'float-ant': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'weather-change': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}