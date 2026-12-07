/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // One family everywhere: the visitor's own system font, like a real desktop.
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        serif: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        pixel: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'Menlo', 'monospace'],
      },
      colors: {
        game: {
          // Paper + ink with a single rose accent. Old token names kept so
          // existing class names keep working.
          cream: '#f4f0ea',
          blush: '#f6dfe5',
          pink: '#c94f75',
          lilac: '#ebe6df',
          purple: '#6f6a64',
          sky: '#ebe6df',
          blue: '#6f6a64',
          mint: '#ebe6df',
          ink: '#1e1c1a',
          night: '#1e1c1a',
          panel: '#ffffff',
          plum: '#9e3457',
          rose: '#9e3457',
          wall: '#d9aaa4',
        },
        primary: {
          light: '#f5f7fa',
          DEFAULT: '#e0e7ff',
          dark: '#312e81',
        },
        accent: {
          blue: '#a7c7e7',
          pink: '#f7c6ce',
          purple: '#d1c4e9',
        },
        dark: '#18181b',
        light: '#f9fafb',
        text: {
          DEFAULT: '#22223b',
          light: '#f9fafb',
        },
      },
      boxShadow: {
        game: '3px 3px 0 #1e1c1a',
        'game-soft': '2px 2px 0 rgba(30, 28, 26, 0.85)',
        sticker: '2px 2px 0 #1e1c1a',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%': { transform: 'translateY(-6px) rotate(2deg)' },
        },
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        twinkle: 'twinkle 3.5s ease-in-out infinite',
        bob: 'bob 4s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
