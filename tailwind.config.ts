import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        minecraft: {
          green: '#4CAF50',
          'dark-green': '#3D8B40',
          black: '#0F0F0F',
          'dark-gray': '#2D2D2D',
          purple: '#7C3AED',
          'nether-red': '#C41E3A',
          'end-purple': '#170B3B',
          stone: '#8C8C8C',
          'light-gray': '#BFBFBF',
        },
      },
      fontFamily: {
        minecraft: ['Minecraft Ten', 'Press Start 2P', 'VT323', ...defaultTheme.fontFamily.sans],
        display: ['Press Start 2P', ...defaultTheme.fontFamily.sans],
        mono: ['VT323', ...defaultTheme.fontFamily.mono],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'minecraft': '0 4px 0 #0F0F0F, inset 0 2px 0 rgba(255,255,255,0.1)',
        'minecraft-lg': '0 8px 0 #0F0F0F, inset 0 2px 0 rgba(255,255,255,0.1)',
        'minecraft-hover': '0 2px 0 #0F0F0F, inset 0 2px 0 rgba(255,255,255,0.1)',
      },
      borderRadius: {
        'minecraft': '0',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      animation: {
        'pulse-minecraft': 'pulse-minecraft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bob': 'bob 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.4s ease-in-out infinite',
      },
      keyframes: {
        'pulse-minecraft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'bob': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-2deg)' },
          '75%': { transform: 'rotate(2deg)' },
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      minHeight: {
        'screen': '100vh',
      },
    },
  },
  plugins: [],
}

export default config
