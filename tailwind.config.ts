import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F4A7B9',
        'primary-dark': '#e8849a',
        gold: '#C9A84C',
        'gold-light': '#e8c97a',
        cream: '#FFF8F5',
        'cream-dark': '#F5EDE8',
        'text-primary': '#2C1A1A',
        'text-secondary': '#8C6B6B',
        'text-muted': '#B89B9B',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(44,26,26,0.08)',
        'card-hover': '0 8px 32px rgba(44,26,26,0.14)',
      },
    },
  },
  plugins: [],
}

export default config
