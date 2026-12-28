/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff6b35',
        'primary-dark': '#e55a2b',
        secondary: '#004e89',
        accent: '#ffd23f',
        muted: '#f5f5f5',
        border: '#e5e5e5',
      },
      // Steps the dark theme uses (border-white/8, bg-white/6 …) that aren't in
      // Tailwind's default scale; without them those classes emit no CSS.
      opacity: { 3: '0.03', 4: '0.04', 6: '0.06', 8: '0.08', 12: '0.12', 18: '0.18' },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

