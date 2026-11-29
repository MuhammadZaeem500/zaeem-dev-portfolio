import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'space-grotesk': ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        'dark-bg': '#1A5F7A',
        'dark-surface': '#2A7A99',
        'text-primary': '#FFFFFF',
        'text-secondary': '#B8D9F1',
        'accent-blue': '#4BA3C3',
      },
    },
  },
  darkMode: 'selector',
};

export default config;
