/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        os: {
          base: 'var(--os-base)',
          baseAlt: 'var(--os-base-alt)',
          glass: 'var(--os-glass)',
          glassStrong: 'var(--os-glass-strong)',
          border: 'var(--os-glass-border)',
          primary: 'var(--os-primary)',
          primaryFg: 'var(--os-primary-fg)',
          secondary: 'var(--os-secondary)',
          tertiary: 'var(--os-tertiary)',
          text: 'var(--os-text)',
          muted: 'var(--os-muted)',
          success: 'var(--os-success)',
        },
        bg: {
          primary: 'var(--os-base)',
          secondary: 'var(--os-base-alt)',
          tertiary: 'var(--os-glass-strong)',
        },
        accent: {
          primary: 'var(--os-primary)',
          secondary: 'var(--os-tertiary)',
          glow: 'var(--os-primary)',
        },
        terminal: {
          green: 'var(--os-success)',
          prompt: 'var(--os-primary)',
          text: '#e2e8f0',
          comment: '#94a3b8',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Geist Mono', 'Fira Code', 'monospace'],
        sans: ['Gabarito', 'Noto Sans Tamil', 'system-ui', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'Gabarito', 'sans-serif'],
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        glitch: 'glitch 3s infinite',
        ping: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        'spin-slow': 'spin 60s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        glitch: {
          '0%, 90%, 100%': { clipPath: 'none', transform: 'none' },
          '91%': { clipPath: 'rect(40px, 9999px, 45px, 0)', transform: 'skew(-0.5deg)' },
          '93%': { clipPath: 'rect(10px, 9999px, 35px, 0)', transform: 'skew(0.3deg)' },
          '95%': { clipPath: 'rect(70px, 9999px, 80px, 0)', transform: 'skew(-0.2deg)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
