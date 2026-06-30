/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coal: '#0b1120',
        slateblue: '#111827',
        steel: '#64748b',
        ember: '#f97316',
        copper: '#ea580c',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        industrial: '0 24px 70px rgba(2, 6, 23, 0.18)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(148, 163, 184, 0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.13) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
