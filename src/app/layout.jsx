import { Cinzel, Montserrat } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata = {
  // endereço do site no ar: se um dia mudar (domínio próprio), troque aqui
  metadataBase: new URL('https://site-sml-comex.vercel.app'),
  title: 'SmL Comex | Seu departamento de Comércio Exterior',
  description:
    'Operação organizada, sob controle e pronta para crescer no mercado internacional. Acompanhamento de embarques, prazos e documentos para empresas que exportam ou querem começar.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}