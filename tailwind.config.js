/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#2F5A3C',
        forestDark: '#24452E',
        leaf: '#3F6E4D',
        cream: '#F4EFE6',
        paper: '#FBF8F2',
        sage: '#E4E4D0',
        gold: '#C9B48F',
        goldLight: '#DACAA6',
        ink: '#1F2419',
        inkSoft: '#3D4436',
        line: '#D8D2C6',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        label: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(31, 36, 25, 0.06)',
        lift: '0 20px 50px rgba(31, 36, 25, 0.10)',
      },
      letterSpacing: {
        label: '0.18em',
      },
      maxWidth: {
        content: '1200px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
