/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080909',
        slateforest: '#101813',
        bengalgreen: '#006A4E',
        bengalred: '#F42A41',
        mutedgreen: '#243C32',
        ink: '#F5F5F0',
        ash: '#A5A5A5',
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'Hind Siliguri', 'sans-serif'],
        sans: ['Inter', 'Noto Sans Bengali', 'system-ui', 'sans-serif'],
        bengali: ['Noto Sans Bengali', 'Hind Siliguri', 'sans-serif'],
        bengaliDisplay: ['Hind Siliguri', 'Noto Sans Bengali', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widecap: '0.28em',
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
