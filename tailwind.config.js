/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // SF-like stack for Mac feel
        display: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Cabinet Grotesk"',
          'ui-sans-serif',
          'sans-serif',
        ],
        body: [
          '"SF Pro Text"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Satoshi"',
          'ui-sans-serif',
          'sans-serif',
        ],
        mono: ['"SF Mono"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
        soft: 'rgb(var(--color-soft) / <alpha-value>)',
        mist: 'rgb(var(--color-mist) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          secondary: 'rgb(var(--color-ink-secondary) / <alpha-value>)',
          tertiary: 'rgb(var(--color-ink-tertiary) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
        },
        mac: {
          blue: '#0071e3',
          red: '#ff5f57',
          yellow: '#febc2e',
          green: '#28c840',
          graphite: '#1d1d1f',
        },
        signal: {
          DEFAULT: '#0071e3',
          hover: '#0077ed',
          deep: '#0066cc',
          mint: '#34c759',
          sky: '#64d2ff',
          blush: '#ff375f',
          peach: '#ff9f0a',
          lilac: '#bf5af2',
          amber: '#ffd60a',
          cyan: '#00c7be',
        },
        apple: {
          blue: '#0071e3',
          'blue-hover': '#0077ed',
          gray: '#6e6e73',
        },
        void: 'rgb(var(--color-canvas) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        card: 'rgb(var(--color-card) / <alpha-value>)',
        glow: {
          cyan: '#64d2ff',
          violet: '#bf5af2',
          pink: '#ff375f',
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'nav-tech': 'navTech 22s linear infinite',
        'pulse-soft': 'pulseSoft 5s ease-in-out infinite',
        orbit: 'orbit 28s linear infinite',
        shimmer: 'shimmer 8s ease-in-out infinite',
        blink: 'blink 1.1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        navTech: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,0.06)',
        lift: '0 24px 60px rgba(0,0,0,0.12)',
        glow: '0 0 60px rgba(0,113,227,0.28)',
        'glow-mint': '0 0 48px rgba(52,199,89,0.22)',
        dock: '0 12px 40px rgba(0,0,0,0.18), inset 0 0.5px 0 rgba(255,255,255,0.6)',
        window: '0 30px 80px rgba(0,0,0,0.14), 0 0 0 0.5px rgba(0,0,0,0.08)',
      },
      backgroundImage: {
        'mesh-hero':
          'radial-gradient(at 12% 18%, rgba(100,210,255,0.55) 0px, transparent 42%), radial-gradient(at 88% 12%, rgba(191,90,242,0.28) 0px, transparent 40%), radial-gradient(at 78% 82%, rgba(0,199,190,0.35) 0px, transparent 45%), radial-gradient(at 18% 88%, rgba(255,159,10,0.25) 0px, transparent 38%)',
      },
      borderRadius: {
        mac: '18px',
        dock: '22px',
      },
    },
  },
  plugins: [],
}
