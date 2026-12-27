module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"','"Plus Jakarta Sans"','system-ui','-apple-system','"Segoe UI"','sans-serif'],
        latin: ['"Plus Jakarta Sans"','system-ui','sans-serif']
      },
      colors: {
        brand: {50:'#f5f3ff',100:'#ede9fe',200:'#ddd6fe',300:'#c4b5fd',400:'#a78bfa',500:'#8b5cf6',600:'#7c3aed',700:'#6d28d9',800:'#5b21b6',900:'#4c1d95',950:'#2e1065'},
        ink: {DEFAULT:'#140a1f',700:'#2a2235',500:'#6b617a',300:'#b0a8ba'},
        sand: '#F6F5F8',
        sale: '#e5484d'
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,10,31,.05), 0 10px 28px -14px rgba(20,10,31,.16)',
        float: '0 16px 44px -12px rgba(20,10,31,.28)'
      }
    }
  },
  content: ['./public/**/*.html', './public/js/**/*.js']
};
