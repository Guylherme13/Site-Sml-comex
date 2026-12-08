'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { whatsappLink } from '@/data/site';

// ---- TEXTO DO HERÓI (edite aqui) ----
const TITULO = 'Operação organizada, sob controle e pronta para crescer no mercado internacional';

const LOGO = '/logo-transparente.png';
const FILTRO_LOGO =
  'hue-rotate(-12deg) saturate(0.75) brightness(0.94) contrast(1.06) drop-shadow(0 14px 38px rgba(0,0,0,0.5))';

export default function Hero() {
  const fundo = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const atualizar = () => {
      frame = 0;
      if (fundo.current) {
        fundo.current.style.transform = `translate3d(0, ${window.scrollY * 0.18}px, 0)`;
      }
    };
    const aoRolar = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(atualizar);
    };

    window.addEventListener('scroll', aoRolar, { passive: true });
    atualizar();

    return () => {
      window.removeEventListener('scroll', aoRolar);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="topo"
      className="relative isolate flex min-h-[72svh] flex-col overflow-hidden bg-navy text-cream md:min-h-[78svh]"
    >
      <div ref={fundo} className="absolute inset-x-0 -top-[10%] -z-20 h-[130%]">
        <Image
          src="/fundo-mapa-sml.png"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
          style={{ filter: 'brightness(0.62) saturate(0.78)' }}
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-navy/38" />

      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-navy via-navy/75 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-12 pt-16 text-center">
        <Image
          src={LOGO}
          alt="SmL Comex"
          width={1600}
          height={900}
          priority
          className="h-auto w-full max-w-[210px] md:max-w-[300px]"
          style={{ filter: FILTRO_LOGO }}
        />

        <h1
          style={{ textTransform: 'none' }}
          className="mt-9 w-full font-display text-[1.15rem] font-medium normal-case leading-[1.3] tracking-[-0.005em] text-cream/95 text-balance md:text-[1.7rem] md:leading-[1.25] lg:text-[1.95rem]"
        >
          {TITULO}
        </h1>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-navy shadow-[0_10px_30px_-8px_rgba(201,162,39,0.6)] transition-all hover:bg-cream hover:shadow-[0_14px_36px_-8px_rgba(201,162,39,0.75)]"
        >
          Falar no WhatsApp
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </section>
  );
}