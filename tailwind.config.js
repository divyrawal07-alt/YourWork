/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#EA580C',
          hover: '#C2410C',
          text: '#C2410C',
          soft: '#FFF7ED',
          border: '#FED7AA',
        },
        canvas: '#FAFAF9',
        surface: '#FFFFFF',
        ink: '#1C1917',
        muted: '#78716C',
        line: '#E7E5E4',
      },
      borderRadius: {
        card: '12px',
        control: '8px',
      },
    },
  },
  plugins: [],
};
