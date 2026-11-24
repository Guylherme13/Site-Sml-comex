/* ============ DESIGN DO SITE ============
   Cores e fontes ficam AQUI. Mudou o valor, mudou o site inteiro.
   Uso nos componentes: bg-navy, text-gold, bg-sand, font-display... */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#172A46', light: '#1F3658' }, // azul-marinho
        gold: { DEFAULT: '#C4A982', dark: '#8F7248' },  // dourado / areia
        cream: '#F8F6F1',                               // fundo claro
        sand: '#E8DFD2',                                // cartões claros
      },
      fontFamily: {
        display: ['var(--font-cinzel)', 'serif'],       // títulos
        sans: ['var(--font-montserrat)', 'sans-serif'], // textos
      },
    },
  },
  plugins: [],
};
