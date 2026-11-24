import Image from 'next/image';
import { hero, whatsappLink } from '@/data/site';

export default function Hero() {
  return (
    <section id="topo" className="bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">{hero.title}</h1>
          <p className="mt-6 text-lg text-gold">{hero.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
               className="rounded bg-gold px-6 py-3 font-semibold text-navy hover:bg-cream">Falar com um especialista</a>
            <a href="#planos" className="rounded border border-gold px-6 py-3 text-gold hover:bg-gold hover:text-navy">Ver planos</a>
          </div>
        </div>
        <Image src="/logo.png" alt="" width={560} height={344} priority className="mx-auto w-full max-w-md" />
      </div>
    </section>
  );
}
