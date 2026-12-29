/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#062817',      // Ultra deep forest
          forest: '#0D4A2F',    // Primary Deep Green
          emerald: '#059669',   // Vibrant emerald
          lime: '#10B981',      // Fresh lime green
          lightLime: '#D1FAE5', // Light lime tint
          navy: '#0B1528',      // Dark navy header/contrast
          darkNavy: '#070E1B',  // Slate/Navy deepest
          accent: '#F59E0B',    // Amber food accent
          surface: '#F8FAFC',   // Off-white / clean background
          cream: '#FAFAF9',     // Warm off-white
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(13, 74, 47, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 12px 32px -4px rgba(13, 74, 47, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 25px -3px rgba(16, 185, 129, 0.35)',
        'glow-lg': '0 0 50px -5px rgba(16, 185, 129, 0.25)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
        scan: {
          '0%, 100%': { top: '5%' },
          '50%': { top: '85%' },
        }
      }
    },
  },
  plugins: [],
}
