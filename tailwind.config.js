/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        aptux: {
          dark: '#0a0a0f',
          darker: '#050508',
          blue: '#0066ff',
          'blue-light': '#3385ff',
          'blue-dark': '#0052cc',
          electric: '#00d4ff',
          purple: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(0, 102, 255, 0.3), 0 0 40px rgba(0, 212, 255, 0.2)'
          },
          '50%': {
            boxShadow: '0 0 30px rgba(0, 102, 255, 0.5), 0 0 60px rgba(0, 212, 255, 0.3)'
          },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
