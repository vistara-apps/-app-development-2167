/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 15%, 95%)',
        accent: 'hsl(260, 100%, 60%)',
        primary: 'hsl(220, 100%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(220, 15%, 15%)',
        textSecondary: 'hsl(220, 15%, 45%)',
        dark: {
          bg: 'hsl(220, 15%, 8%)',
          surface: 'hsl(220, 15%, 12%)',
          accent: 'hsl(260, 100%, 60%)',
          primary: 'hsl(220, 100%, 50%)',
          textPrimary: 'hsl(220, 15%, 95%)',
          textSecondary: 'hsl(220, 15%, 65%)',
        }
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '6px',
      },
      spacing: {
        'lg': '24px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'lg': '0 12px 32px hsla(0, 0%, 0%, 0.16)',
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 350ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      }
    },
  },
  plugins: [],
}