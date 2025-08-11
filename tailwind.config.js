/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './messages/**/*.json'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        terracotta: {
          900: '#7B3E2E',
          600: '#B35E44',
          300: '#DFA58F'
        },
        olive: {
          900: '#2F3C2C',
          600: '#586B4A'
        },
        sand: {
          50: '#F6F1EA'
        },
        bone: {
          100: '#F2EAE0'
        },
        ink: {
          900: '#1E1B16'
        }
      },
      fontFamily: {
        heading: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        arabicHeading: ['var(--font-amiri)', 'serif'],
        arabicBody: ['var(--font-noto-kufi)', 'sans-serif']
      }
    }
  },
  plugins: []
};