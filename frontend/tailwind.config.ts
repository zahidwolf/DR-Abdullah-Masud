import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        'dark-bg': '#0f1f1a',
        'dark-card': 'rgba(255,255,255,0.05)',
        card: '#ffffff',
        accent: {
          DEFAULT: '#0d9e8a',
          light: '#14b8a0',
          dark: '#0a7a6a',
          muted: 'rgba(13,158,138,0.15)',
        },
        'teal-primary': '#0d9e8a',
        'teal-light': '#14b8a0',
        'teal-dark': '#0a7a6a',
        'teal-muted': 'rgba(13,158,138,0.15)',
        muted: '#6b7280',
        'muted-dark': '#94a3b8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #0d9e8a 0%, #0a7a6a 100%)',
        'gradient-radial': 'radial-gradient(ellipse at center, rgba(13,158,138,0.15) 0%, transparent 70%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
