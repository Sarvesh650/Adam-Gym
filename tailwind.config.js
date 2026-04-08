/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff0000',
          dark: '#cc0000',
          light: '#ff3333',
        },
        secondary: {
          DEFAULT: '#0a0a0a',
          dark: '#000000',
          light: '#1a1a1a',
        },
        accent: {
          red: '#ff4d4d',
          dark: '#121212',
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gym-hero': "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
        'gym-gradient': "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
        'neon-red': "linear-gradient(to right, #ff0000, #ff4d4d)",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
