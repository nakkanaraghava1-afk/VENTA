/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vanta: {
          bg: '#050505',
          surface: '#0c0c0d',
          border: '#1c1c1f',
          text: '#f5f5f7',
          muted: '#8a8a93',
          silver: '#c8c8d0',
          accent: '#e5e5ea',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      animation: {
        'glow-pulse': 'glowpulse 4s ease-in-out infinite',
        'grid-move': 'gridmove 8s linear infinite',
      },
    },
  },
  plugins: [],
};
