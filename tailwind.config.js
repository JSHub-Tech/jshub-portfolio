export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      colors: {
        canvas: {
          DEFAULT: '#F5F2EB',
          white: '#FFFFFF',
          sand: '#EBE6DC',
          dark: '#121211',
          charcoal: '#1B1B19',
        },
        ink: {
          DEFAULT: '#121211',
          muted: '#44403C',
          light: '#78716C',
        },
        line: {
          light: '#E2DDD3',
          dark: '#2B2B28',
        },
        brand: {
          DEFAULT: '#AC2C2B',
          hover: '#8E2221',
          soft: '#F6E5E4',
        },
      },
    },
  },
  plugins: [],
};
