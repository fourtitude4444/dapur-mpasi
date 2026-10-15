/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: {
            DEFAULT: '#FBBF24',
            light: '#FEF08A',
            dark: '#D97706',
          },
          orange: {
            DEFAULT: '#FB923C',
            light: '#FED7AA',
            dark: '#EA580C',
          },
          coral: {
            DEFAULT: '#F43F5E',
            light: '#FECDD3',
            dark: '#BE123C',
          },
          teal: {
            DEFAULT: '#14B8A6',
            light: '#CCFBF1',
            dark: '#0F766E',
          },
          green: {
            DEFAULT: '#22C55E',
            light: '#DCFCE7',
            dark: '#15803D',
          },
          cream: {
            DEFAULT: '#FFFDF7',
            50: '#FFFEFA',
            100: '#FFFBEB',
            200: '#FEF3C7',
          },
          purple: {
            DEFAULT: '#8B5CF6',
            light: '#EDE9FE',
            dark: '#6D28D9',
          },
        },
      },
      fontFamily: {
        display: ['Fredoka', 'Outfit', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'playful': '0 8px 0 0 rgba(0, 0, 0, 0.08)',
        'playful-colored': '0 8px 0 0 rgba(251, 146, 60, 0.25)',
        'playful-teal': '0 8px 0 0 rgba(20, 184, 166, 0.25)',
        'playful-yellow': '0 8px 0 0 rgba(251, 191, 36, 0.3)',
        'playful-card': '0 12px 24px -4px rgba(251, 146, 60, 0.12), 0 4px 8px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(-3%)' },
          '50%': { transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      animation: {
        'bounce-subtle': 'bounceSubtle 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
