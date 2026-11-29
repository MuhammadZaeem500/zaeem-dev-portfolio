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
        'cairo-play': ['"Cairo Play"', 'sans-serif'],
        'montserrat-alternates': ['"Montserrat Alternates"', 'sans-serif'],
        'montserrat': ['"Montserrat"', 'sans-serif'],
        'rubik-storm': ['"Rubik Storm"', 'sans-serif'],
        'science-gothic': ['"Science Gothic"', 'sans-serif'],
      },
      colors: {
        // Base Canvas - Very Dark Navy/Blue
        'canvas': '#090B10',              // Primary background - ultra dark
        'canvas-dark': '#0F172A',         // Slightly lighter variant

        // Interactive Accent - Sky Cyan
        'sky-cyan': '#0EA5E9',            // Primary accent for buttons, borders, active links
        'sky-cyan-dark': '#0284C7',       // Hover state - darker cyan
        'sky-cyan-light': '#06B6D4',      // Secondary accents

        // Typography Palette
        'slate-light': '#F8FAFC',         // Primary text (white/near-white)
        'slate-subtle': '#94A3B8',        // Secondary text (light gray)
        'text-primary': '#F8FAFC',        // Headings
        'text-secondary': '#E2E8F0',      // Body text
        'text-muted': '#94A3B8',          // Muted text

        // Legacy Support & Backward Compatibility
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
        // Subtle grid overlay pattern with cyan (5-10% opacity)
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