/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        bg: '#050816',
        accent: '#00BFFF',
        ink: '#FFFFFF',
        mute: '#B8C0D0',
        border: 'rgba(255,255,255,0.12)',
        glass: 'rgba(255,255,255,0.08)',
        'glass-strong': 'rgba(255,255,255,0.12)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00BFFF 0%, #5D5FEF 50%, #7A5CFF 100%)',
        'brand-radial':
          'radial-gradient(ellipse at top, rgba(0,191,255,0.18), transparent 60%), radial-gradient(ellipse at bottom right, rgba(122,92,255,0.18), transparent 60%)',
      },
      boxShadow: {
        'glow-blue': '0 0 40px rgba(0, 191, 255, 0.35)',
        'glow-violet': '0 0 40px rgba(122, 92, 255, 0.35)',
        'card-soft': '0 10px 30px rgba(0, 0, 0, 0.35)',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'border-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'blob-drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(40px,-30px,0) scale(1.05)' },
          '66%': { transform: 'translate3d(-30px,40px,0) scale(0.95)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'gradient-shift': 'gradient-shift 12s ease infinite',
        'border-spin': 'border-spin 6s linear infinite',
        'blob-drift': 'blob-drift 18s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'float-y': 'float-y 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
