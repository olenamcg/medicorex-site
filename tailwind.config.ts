import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blue:     { DEFAULT: '#2A419A', 50: '#EEF1F9', 100: '#D5DCEF', 500: '#2A419A', 700: '#1e2f70' },
        red:      { DEFAULT: '#EF4340' },
        dark:     { DEFAULT: '#414042' },
        navy:     { DEFAULT: '#0D1B3E', light: '#162347' },
        teal:     { DEFAULT: '#028090', light: '#03a0b5' },
        gold:     { DEFAULT: '#C9932A', light: '#e0a930' },
        offwhite: { DEFAULT: '#F4F8FA' },
      },
      fontWeight: {
        '400': '400',
        '600': '600',
        '700': '700',
        '800': '800',
        '900': '900',
      },
      fontFamily: {
        // TODO: swap back to ['Gilroy', 'var(--font-inter)', 'sans-serif'] once Gilroy files are in /public/fonts/
        gilroy: ['var(--font-inter)', 'Inter', 'sans-serif'],
        sans:   ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', fontWeight: '900' }],
        'h1':      ['clamp(2rem, 4vw, 3rem)',   { lineHeight: '1.15', fontWeight: '700' }],
        'h2':      ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2', fontWeight: '700' }],
        'h3':      ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.25', fontWeight: '600' }],
        'lead':    ['clamp(1rem, 1.5vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      spacing: {
        'section': '6rem',
        'section-sm': '4rem',
      },
      maxWidth: {
        'content': '1280px',
        'prose-lg': '72ch',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
