import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}', 
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8', // Example primary color
        secondary: '#FBBF24', // Example secondary color
      },
      spacing: {
        '72': '18rem', // Example custom spacing
        '84': '21rem',
        '96': '24rem',
      },
    },
  },
  plugins: [],
};

export default config;