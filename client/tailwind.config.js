/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'purple-light': '#f5f3ff',
        'purple-card': '#ffffff',
        'purple-secondary': '#ede9fe',
        'purple-tertiary': '#ddd6fe',
        'purple-text': '#7c3aed', // LIGHTER TEXT COLOR (was #4c1d95)
        'purple-sub': '#8b5cf6', // Balanced subtext (was #6d28d9)
        'purple-muted': '#a78bfa',
        'purple-accent': 'rgb(139, 92, 246)',
        'purple-accent-hover': '#7c3aed',
      },
      boxShadow: {
        'purple-sm': '0 1px 3px rgba(139, 92, 246, 0.1)',
        'purple-md': '0 4px 12px rgba(139, 92, 246, 0.08)',
        'purple-lg': '0 12px 24px rgba(139, 92, 246, 0.12)',
      }
    },
  },
  plugins: [],
}
