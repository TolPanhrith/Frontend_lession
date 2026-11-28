export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        background: '#F7F5F2',
        surface: '#FFFFFF',
        'surface-muted': '#EFEDE9',
        border: '#DDD9D3',
        'text-primary': '#1A1916',
        'text-secondary': '#6B6760',
        'text-muted': '#A09D99',
        accent: '#1B3A6B',
        'accent-hover': '#142E56',
        'accent-light': '#E8EDF5',
        success: '#2D6A4F',
        warning: '#92612A',
        danger: '#8B2020',
        dark: {
          background: '#141412',
          surface: '#1E1D1B',
          muted: '#272522',
          border: '#333129',
          primary: '#F0EDE8',
          secondary: '#A09D99',
          accent: '#4A72B0',
        },
      },
      fontFamily: {
        display: ['DM Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(26, 25, 22, 0.06)',
      },
    },
  },
  plugins: [],
}
