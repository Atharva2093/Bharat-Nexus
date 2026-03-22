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
        danger: '#dc2626',
        warning: '#f59e0b',
        success: '#10b981',
        industrial: {
          dark: '#0f172a',
          slate: '#1e293b',
          card: '#1a2332',
          accent: '#f97316',
        },
      }
    },
  },
  plugins: [],
}
export default config
