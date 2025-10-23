/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Universidad Santo Tomás - Tunja (approximate palette)
        santoto: {
          DEFAULT: '#0C3B7B', // deep blue (primary)
          red: '#C92F24',     // university red (secondary)
          darkred: '#B71C1C',
          yellow: '#FFDD00',  // accent
          brown: '#A65A3B',
          orange: '#F29C1F',
          slateblue: '#546EA8',
          graysoft: '#BEC3CF'
        }
      }
    },
  },
  plugins: [],
};
