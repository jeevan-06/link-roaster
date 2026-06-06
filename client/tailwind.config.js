/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        cream: '#F5F5F5',
        ash: '#888888',
        smoke: '#333333',
        ember: '#FF3B30',
        gold: '#FFCC00',
        stamp: '#FF3B30',
        classified: '#FFCC00',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        mono: ['Inter', 'monospace'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      }
    },
  },
  plugins: [],
}
