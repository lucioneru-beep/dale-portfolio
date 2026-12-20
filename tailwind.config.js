/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-soft': 'rgb(var(--color-accent-soft) / <alpha-value>)',
        sand: 'rgb(var(--color-sand) / <alpha-value>)',
        warm: 'rgb(var(--color-warm) / <alpha-value>)',
      },
      boxShadow: {
        soft: '0 10px 35px rgba(28, 28, 26, 0.06)',
        lift: '0 16px 40px rgba(28, 28, 26, 0.10)',
      },
    },
  },
  plugins: [],
};
