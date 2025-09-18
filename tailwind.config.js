/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'mono': ['IBM Plex Mono', 'Courier Prime', 'Courier New', 'monospace'],
        'typewriter': ['Courier Prime', 'Courier New', 'monospace'],
      },
      colors: {
        // Vintage Color Palette
        'paper': '#f5f3f0',
        'ink': '#2d4a3e',
        'muted-green': '#6b8068',
        'warm-brown': '#8b7d6b',
        'cream': '#f8f6f3',
        'charcoal': '#3a3a3a',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'typewriter': 'typewriter 3s steps(40, end)',
        'blink': 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};