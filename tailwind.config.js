/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Coding-themed color palette
        bg: {
          primary: '#0d1117',
          secondary: '#161b22',
          tertiary: '#21262d',
          card: '#161b22',
          cardHover: '#21262d',
        },
        text: {
          primary: '#e6edf3',
          secondary: '#8b949e',
          muted: '#6e7681',
          accent: '#58a6ff',
          accentSecondary: '#a371f7',
          success: '#3fb950',
          warning: '#d29922',
          error: '#f85149',
        },
        border: {
          primary: '#30363d',
          secondary: '#484f58',
          accent: '#58a6ff',
        },
        accent: {
          primary: '#58a6ff',
          secondary: '#a371f7',
          tertiary: '#f78166',
          success: '#3fb950',
          warning: '#d29922',
          error: '#f85149',
        },
      },
      fontFamily: {
        sans: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'typing': 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(88, 166, 255, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(163, 113, 247, 0.4)' },
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        'blink-caret': {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: '#58a6ff' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'code-gradient': 'linear-gradient(135deg, #58a6ff 0%, #a371f7 50%, #f78166 100%)',
        'mesh-gradient': 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #0d1117 100%)',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(88, 166, 255, 0.15)',
        'glow-lg': '0 0 60px rgba(88, 166, 255, 0.2)',
        'inner-glow': 'inset 0 0 30px rgba(88, 166, 255, 0.1)',
      },
    },
  },
  plugins: [],
}