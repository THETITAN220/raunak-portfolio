const c = (v) => `rgb(var(--${v}) / <alpha-value>)`

module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.js', './components/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--f-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--f-mono)', 'monospace'],
      },
      colors: {
        bg: c('bg'),
        surface: c('surface'),
        card: c('card'),
        ink: c('ink'),
        muted: c('muted'),
        primary: c('primary'),
        accent: c('accent'),
        border: c('border'),
        // Exact Coolors palette: 353535-3c6e71-ffffff-d9d9d9-284b63
        palette: {
          charcoal: '#353535',
          teal: '#3c6e71',
          white: '#ffffff',
          platinum: '#d9d9d9',
          navy: '#284b63',
        },
      },
    },
  },
}
