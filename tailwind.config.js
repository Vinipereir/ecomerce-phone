/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0D0D0D',
        neon: '#00D4FF',
        neon2: '#0066FF',
        neonHover: '#00FFCC',
        panel: '#111111',
      },
      boxShadow: {
        glow: '0 0 20px rgba(0,212,255,0.55), 0 0 48px rgba(0,102,255,0.22)',
        card: '0 0 0 1px rgba(0,212,255,0.35), 0 20px 70px rgba(0,0,0,0.55)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px), radial-gradient(circle at top, rgba(0,212,255,0.18), transparent 32%)',
      },
    },
  },
  plugins: [],
};
