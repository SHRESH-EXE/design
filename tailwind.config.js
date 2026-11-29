/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lpu: {
          orange: '#FF6B00', // Signature luminous amber-orange
          orangeHover: '#FF7D1A',
          amber: '#F59E0B',
          bg: '#080B11',
          surface: '#0F1523',
          card: '#131A2D',
          border: 'rgba(255, 255, 255, 0.08)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-amber': '0 0 28px -4px rgba(255, 107, 0, 0.35)',
        'glow-subtle': '0 0 20px -2px rgba(255, 107, 0, 0.15)',
        'panel': '0 16px 40px -12px rgba(0, 0, 0, 0.7), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
      }
    },
  },
  plugins: [],
}
