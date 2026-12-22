/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        surface: {
          dark: '#09090b',
          darkCard: '#111114',
          darkElevated: '#18181b',
          light: '#fafaf9',
          lightCard: '#ffffff',
          lightElevated: '#f4f4f5',
        },
        accent: {
          DEFAULT: '#10b981',
          dark: '#059669',
          soft: '#34d399',
        },
      },
    },
  },
  plugins: [],
};
