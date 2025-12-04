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
        primary: {
          gold: '#C9A961',
          dark: '#121212',
        },
        background: {
          dark: '#121212',
          card: '#1A1A1A',
          cardDark: '#0F0F0F',
        },
        text: {
          primary: '#E8E8E8', // Matching Flutter AppColors.textPrimary
          secondary: '#9CA3AF',
          dark: '#000000',
        },
        info: '#3B82F6',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
      },
    },
  },
  plugins: [],
}

