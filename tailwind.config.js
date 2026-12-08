/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#102D69',
          royal: '#0D6EFD',
          teal: '#0DA6A6',
          magenta: '#D52983',
          purple: '#7C3AED',
          orange: '#FF7A00',
          gold: '#F4B942',
          green: '#22A83A',
          softblue: '#EFF6FF',
          ice: '#E6F7F7',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 14px 36px -12px rgba(16, 45, 105, 0.16)',
        card: '0 10px 28px -8px rgba(16, 45, 105, 0.12)',
        glow: '0 14px 32px -8px rgba(13, 166, 166, 0.36)',
        magenta: '0 14px 32px -8px rgba(213, 41, 131, 0.32)',
      },
    },
  },
  plugins: [],
};
