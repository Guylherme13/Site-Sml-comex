import Image from 'next/image';
import { whatsappLink } from '@/data/site';

// Menu do topo. Para adicionar um item, inclua uma linha em "links".
const links = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#planos', label: 'Planos' },
  { href: '#contato', label: 'Contato' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur border-b border-gold/20">
      <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
        <a href="#topo" aria-label="SmL Comex, início">
          <Image src="/logo.png" alt="SmL Comex" width={96} height={59} />
        </a>
        <nav className="hidden md:flex gap-8 text-sm text-cream/90">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold focus-visible:outline outline-gold">{l.label}</a>
          ))}
        </nav>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
           className="rounded bg-gold px-4 py-2 text-sm font-semibold text-navy hover:bg-cream">
          Falar no WhatsApp
        </a>
      </div>
    </header>
  );
}
