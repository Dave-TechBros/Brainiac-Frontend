/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        elevated: 'rgb(var(--elevated) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        line: {
          DEFAULT: 'rgb(var(--line) / <alpha-value>)',
          strong: 'rgb(var(--line-strong) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'rgb(var(--muted) / <alpha-value>)',
          subtle: 'rgb(var(--subtle) / <alpha-value>)',
        },
        backdrop: 'rgb(var(--backdrop) / <alpha-value>)',
        brand: {
          DEFAULT: 'rgb(var(--brand) / <alpha-value>)',
          hover: 'rgb(var(--brand-hover) / <alpha-value>)',
          soft: 'rgb(var(--brand-soft) / <alpha-value>)',
          ink: 'rgb(var(--brand-ink) / <alpha-value>)',
        },
        idea: {
          DEFAULT: 'rgb(var(--idea) / <alpha-value>)',
          hover: 'rgb(var(--idea-hover) / <alpha-value>)',
          soft: 'rgb(var(--idea-soft) / <alpha-value>)',
          ink: 'rgb(var(--idea-ink) / <alpha-value>)',
        },
        signal: {
          DEFAULT: 'rgb(var(--signal) / <alpha-value>)',
          soft: 'rgb(var(--signal-soft) / <alpha-value>)',
        },
        danger: {
          DEFAULT: 'rgb(var(--danger) / <alpha-value>)',
          soft: 'rgb(var(--danger-soft) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'rgb(var(--success) / <alpha-value>)',
          soft: 'rgb(var(--success-soft) / <alpha-value>)',
        },
        warning: {
          DEFAULT: 'rgb(var(--warning) / <alpha-value>)',
          soft: 'rgb(var(--warning-soft) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Inter', '"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"Geist Mono"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.04em' }],
        xs: ['0.75rem', { lineHeight: '1.125rem' }],
        sm: ['0.875rem', { lineHeight: '1.375rem' }],
        base: ['0.9375rem', { lineHeight: '1.6rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.015em' }],
        xl: ['1.375rem', { lineHeight: '1.875rem', letterSpacing: '-0.025em' }],
        '2xl': ['1.75rem', { lineHeight: '2.25rem', letterSpacing: '-0.03em' }],
        '3xl': ['2.25rem', { lineHeight: '2.625rem', letterSpacing: '-0.035em' }],
        '4xl': ['2.875rem', { lineHeight: '3.25rem', letterSpacing: '-0.04em' }],
        '5xl': ['3.5rem', { lineHeight: '3.75rem', letterSpacing: '-0.045em' }],
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '17': '4.25rem',
        '18': '4.5rem',
        '20': '5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        gap: 'var(--layout-gap)',
        margin: 'var(--layout-margin)',
      },
      borderRadius: {
        xs: '0.375rem',
        sm: '0.5rem',
        control: '0.625rem',
        mark: '0.625rem',
        md: '0.75rem',
        panel: '0.875rem',
        lg: '0.875rem',
        xl: '1rem',
        card: '1rem',
        '2xl': '1.25rem',
        modal: '1.25rem',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-xs)',
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        popover: 'var(--shadow-popover)',
        modal: 'var(--shadow-modal)',
        glow: 'var(--shadow-mark)',
        mark: 'var(--shadow-mark)',
      },
      maxWidth: {
        shell: 'var(--shell-max)',
        content: 'var(--content-max)',
        prose: '68ch',
      },
      transitionTimingFunction: {
        smooth: 'var(--ease-smooth)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.985)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'backdrop-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        shimmer: {
          from: { backgroundPosition: '-200% 0' },
          to: { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 420ms var(--ease-smooth) both',
        'float-soft': 'float-soft 6s ease-in-out infinite',
        'float-delayed': 'float-soft 7s ease-in-out 1.2s infinite',
        'modal-in': 'modal-in 220ms var(--ease-smooth) both',
        'backdrop-in': 'backdrop-in 180ms ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
