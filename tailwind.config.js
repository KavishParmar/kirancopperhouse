/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#FF6B35',
        accent: '#10B981',
        textDark: '#1F2937',
        textLight: '#6B7280',
        bg: '#F9FAFB',
        border: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 25px -15px rgba(0, 0, 0, 0.25)',
        card: '0 12px 30px -20px rgba(15, 23, 42, 0.35)',
      },
      borderRadius: {
        xl: '12px',
        lg: '10px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
