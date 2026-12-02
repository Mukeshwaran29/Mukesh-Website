/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist Sans', 'SF Pro Display', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'SF Mono', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        geist: {
          bg: 'var(--color-bg)',
          'bg-secondary': 'var(--color-bg-secondary)',
          fg: 'var(--color-fg)',
          'fg-secondary': 'var(--color-fg-secondary)',
          'fg-tertiary': 'var(--color-fg-tertiary)',
          border: 'var(--color-border)',
          'border-hover': 'var(--color-border-hover)',
          accent: '#FE5000',
          'accent-hover': '#FF6E2D',
          'accent-light': '#FF8A4C',
          'accent-bg': 'rgba(254, 80, 0, 0.12)',
          red: '#fc0035',
          'red-bg': 'rgba(252, 0, 53, 0.12)',
          amber: '#FF8A4C',
          'amber-bg': 'rgba(254, 80, 0, 0.12)',
          green: '#34d399',
          'green-bg': 'rgba(52, 211, 153, 0.12)',
        },
        obsidian: {
          DEFAULT: '#09090B',
          glass: '#111217',
        },
        seismic: {
          orange: '#FE5000',
          hover: '#FF6E2D',
          glow: '#FF8A4C',
          tint: 'rgba(254, 80, 0, 0.12)',
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        geist: '8px',
        'geist-md': '12px',
        'geist-lg': '16px',
      },
      boxShadow: {
        card: 'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 8px 32px rgba(0, 0, 0, 0.4)',
        'seismic-glow': '0 0 28px rgba(254, 80, 0, 0.45)',
        'white-glow': '0 0 24px rgba(255, 255, 255, 0.22)',
        popover: '0 4px 24px rgba(0, 0, 0, 0.5)',
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        wide: '0.05em',
      },
    },
  },
  plugins: [],
};
