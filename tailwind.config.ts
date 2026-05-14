import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f3ede6',
        paperSoft: '#f8f3ec',
        ink: '#2f241f',
        muted: '#735c52',
        accent: '#f21f1f',
        accentSoft: '#ffe2e0',
        card: '#fff9f3',
        line: '#e7ddd0',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(65, 39, 29, 0.08)',
      },
      backgroundImage: {
        texture:
          'radial-gradient(circle at top left, rgba(242, 31, 31, 0.08), transparent 22%), radial-gradient(circle at right top, rgba(47, 36, 31, 0.05), transparent 30%)',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;