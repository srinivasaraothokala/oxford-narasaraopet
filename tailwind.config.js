/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oxford: {
          DEFAULT: '#082A63',
          primary: '#082A63',
          secondary: '#0B4EA2',
          accent: '#1769D1',
          light: '#F5F9FF',
          dark: '#0B2450',
          textSecondary: '#5D6B82',
        },
        primary: {
          DEFAULT: '#082A63',
          dark: '#051C42',
          light: '#0B4EA2',
        },
        accent: {
          DEFAULT: '#1769D1',
          dark: '#0B4EA2',
          light: '#3B82F6',
        },
        amber: {
          DEFAULT: '#D97706',
          dark: '#B45309',
          light: '#F59E0B',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F5F9FF',
        },
        cream: '#F5F9FF',
        text: {
          primary: '#0B2450',
          secondary: '#5D6B82',
        },
        success: '#059669',
      },
      fontFamily: {
        editorial: ['"DM Serif Display"', '"Playfair Display"', 'Georgia', 'serif'],
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      screens: {
        'mobile': '375px',
        'tablet': '768px',
        'laptop': '1024px',
        'desktop': '1280px',
        'ultrawide': '1536px',
      },
    },
  },
  plugins: [],
}
