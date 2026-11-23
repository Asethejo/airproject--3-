/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {},
  },
  corePlugins: {
    // Disable preflight to avoid breaking the existing dashboard styles
    preflight: false,
  },
  plugins: [],
}
