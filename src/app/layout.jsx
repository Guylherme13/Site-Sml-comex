import { Cinzel, Montserrat } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata = {
  title: 'SmL Comex | Suporte administrativo em Comércio Exterior',
  description:
    'Acompanhamento de embarques, controle de prazos e relatórios para empresas que exportam e importam.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
