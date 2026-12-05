import Image from 'next/image';

// Mesma logo e mesma correção de cor do Hero.
// Se mudar aqui, mude também no Hero.jsx para as duas continuarem iguais.
const LOGO = '/logo-transparente.png';
const COR_LOGO = 'hue-rotate(-12deg) saturate(0.75) brightness(0.94) contrast(1.06)';

// Menu do topo. Para adicionar um item, inclua uma linha em "links".
const links = [
  { href: '#servicos', label: 'O que fazemos' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#sobre', label: 'Quem somos' },
  { href: '#contato', label: 'Contato' },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/20 bg-navy/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#topo" aria-label="SmL Comex, início" className="shrink-0">
          <Image
            src={LOGO}
            alt="SmL Comex"
            width={1600}
            height={900}
            priority
            className="h-11 w-auto sm:h-12"
            style={{ filter: COR_LOGO }}
          />
        </a>

        <nav className="hidden gap-6 whitespace-nowrap text-sm text-cream/90 md:flex lg:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-gold focus-visible:outline outline-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}