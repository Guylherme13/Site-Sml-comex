# Site SmL Comex

## Rodar no computador
1. Instale o Node.js (versão LTS): https://nodejs.org
2. Abra o terminal nesta pasta e rode: `npm install`
3. Depois: `npm run dev` e abra http://localhost:3000

## Onde mexer
- Textos, planos, preços, WhatsApp e e-mail: `src/data/site.js`
- Cores e fontes: `tailwind.config.js`
- Ordem das seções: `src/app/page.jsx`
- Cada seção do site: um arquivo em `src/components/`

## Antes de publicar
Troque o WhatsApp e o e-mail em `src/data/site.js` (estão com valores de exemplo).
