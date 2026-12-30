import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        forest: '#203B35',
        sage: '#829889',
        cream: '#F7F5EF',
        sand: '#E9E3D7',
        ink: '#26332F'
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
        serif: ['Georgia', 'Times New Roman', 'serif']
      },
      boxShadow: {
        soft: '0 18px 60px rgba(32, 59, 53, 0.09)'
      }
    }
  },
  plugins: []
};
export default config;
