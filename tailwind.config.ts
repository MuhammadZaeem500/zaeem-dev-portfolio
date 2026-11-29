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
        'space-grotesk': ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
        'cairo-play': ['var(--font-cairo-play)', 'Cairo Play', 'sans-serif'],
        'montserrat-alternates': ['var(--font-montserrat-alternates)', 'Montserrat Alternates', 'sans-serif'],
        'montserrat': ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
        'rubik-storm': ['var(--font-rubik-storm)', 'Rubik Storm', 'serif'],
      },
      colors: {
        'canvas': '#090B10',
        'canvas-dark': '#0F172A',
        'sky-cyan': '#0EA5E9',
        'sky-cyan-dark': '#0284C7',
        'sky-cyan-light': '#06B6D4',
        'slate-light': '#F8FAFC',
        'slate-subtle': '#E2E8F0',
        'text-primary': '#F8FAFC',
        'text-secondary': '#E2E8F0',
        'text-muted': '#94A3B8',
        'bg-dark': '#090B10',
        'bg-darker': '#050812',
        'cyan-accent': '#0EA5E9',
        'cyan-dark': '#0284C7',
        'cyan-light': '#06B6D4',
        'navy-slate': '#090B10',
        'cerulean': '#0EA5E9',
        'sky-ice': '#0EA5E9',
      },
      backgroundImage: {
        'grid': 'linear-gradient(0deg, transparent 24%, rgba(14, 165, 233, 0.08) 25%, rgba(14, 165, 233, 0.08) 26%, transparent 27%, transparent 74%, rgba(14, 165, 233, 0.08) 75%, rgba(14, 165, 233, 0.08) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(14, 165, 233, 0.08) 25%, rgba(14, 165, 233, 0.08) 26%, transparent 27%, transparent 74%, rgba(14, 165, 233, 0.08) 75%, rgba(14, 165, 233, 0.08) 76%, transparent 77%, transparent)',
      },
      backgroundSize: {
        'grid': '50px 50px',
      },
    },
  },
  darkMode: 'selector',
};

export default config;
