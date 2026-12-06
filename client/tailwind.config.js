/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      colors: {
        brand: {
          lime: '#86d61d',
          limeDark: '#74bf14',
          limeLight: '#f1f9e6',
          navy: '#1a2b42',
          footerNavy: '#073566',
          slate: '#5c6b7f',
          muted: '#6c7a8c',
          bgSoft: '#f8fafc',
          heroStart: '#77bc1f',
          heroMid: '#4c8e2a',
          heroEnd: '#193b29'
        }
      }
    }
  },
  plugins: []
}
