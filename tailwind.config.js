/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'clu-primary': '#1e3a8a',
        'clu-accent': '#60a5fa',
        'clu-snow': '#f0f9ff',
        'clu-hover': '#3b82f6',
      },
    },
  },
  plugins: [],
}