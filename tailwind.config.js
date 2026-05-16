/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:   ['Arial', 'Helvetica', 'system-ui', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
        serif:  ['Newsreader', 'Georgia', 'serif'],
        mono:   ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        accent: '#991b1b',
      },
    },
  },
  plugins: [],
}
