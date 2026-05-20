import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#080F1E',
          900: '#0D1A2E',
          800: '#162540',
          700: '#1F3157',
        },
        teal: {
          400: '#00C49A',
          300: '#2DD4AA',
          200: '#5DCAA5',
        },
        amber: {
          400: '#F5A623',
        },
        red: {
          400: '#DC2626',
        },
        gray: {
          100: '#F3F4F6',
          300: '#9CA3AF',
          400: '#6B7280',
          500: '#4B5563',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      keyframes: {
        'rack-pulse': {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        'led-blink': {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'bar-flux': {
          '0%,100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'spinner-rotate': {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-dot': {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        'rack-pulse': 'rack-pulse 2s ease-in-out infinite',
        'led-blink': 'led-blink 0.8s ease-in-out infinite',
        'bar-flux': 'bar-flux 1s ease-in-out infinite',
        'spinner-rotate': 'spinner-rotate 0.8s linear infinite',
        'pulse-dot': 'pulse-dot 2s infinite',
      },
    },
  },
};

export default config;
