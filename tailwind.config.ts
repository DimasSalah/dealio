export default {
  content: ['./app/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        bg: '#1a1a1a',
        surface: '#111111',
        cream: '#f5f0e8',
        muted: '#888888',
        yellow: '#ffd400',
        red: '#ff3333',
        pink: '#ff69b4',
        blue: '#3a86ff',
        green: '#06d6a0',
        orange: '#ff6b35'
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace']
      },
      boxShadow: {
        'brutal-sm': '3px 3px 0 #000',
        brutal: '4px 4px 0 #000',
        'brutal-md': '6px 6px 0 #000',
        'brutal-lg': '8px 8px 0 #000'
      }
    }
  }
}
