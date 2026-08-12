export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#080a12',
        surface2: '#11151f',
        accent: '#6ce8ff',
        accent2: '#4d9eff',
        muted: '#8f9cb0',
        panel: '#0d1320',
        border: 'rgba(255,255,255,0.08)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(108, 232, 255, 0.12), 0 24px 80px rgba(20, 38, 60, 0.45)',
        soft: '0 18px 70px rgba(4, 10, 23, 0.35)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.28em',
      },
      spacing: {
        '13': '3.25rem',
        '15': '3.75rem',
      },
    },
  },
  plugins: [],
};
