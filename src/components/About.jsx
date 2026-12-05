import Image from 'next/image';
import SectionHeading from './SectionHeading';

// ---- FOTO DA SEÇÃO ----
// Nome IDÊNTICO ao arquivo em public/, com extensão e barra no início.
const FOTO = '/quem-somos.png';

// ---- QUEM SOMOS ----
const NOME = 'Samuel Vieira';

const TITULO = 'Seu departamento de comércio exterior';

const abertura =
  'Comércio exterior organizado e acompanhado, sem ampliar sua equipe.';

const paragrafo =
  'Quem cuida de vendas, produção e financeiro raramente tem tempo para acompanhar prazos, documentos e embarques. A SmL assume essa rotina: monitora cada processo, organiza a documentação, cobra as pendências dos fornecedores e mantém você informado sobre o que está em curso e o que precisa de decisão.';

const diferencial =
  'Um único ponto de contato para acompanhar todos os fornecedores do embarque, com histórico de cada processo registrado.';

export default function About() {
  return (
    <section id="quem-somos" className="scroll-mt-20 overflow-hidden py-24">
      {/* âncora antiga: mantém o menu funcionando se ele ainda aponta para #sobre */}
      <span id="sobre" aria-hidden="true" className="block h-0 scroll-mt-20" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <SectionHeading kicker="Quem somos" title={TITULO} />

            <p className="mt-5 max-w-xl font-display text-base leading-snug text-navy/80 md:text-lg">
              {abertura}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-navy/75 md:text-base">
              {paragrafo}
            </p>

            <p className="mt-8 max-w-xl border-l-2 border-gold pl-5 text-sm font-medium leading-relaxed text-navy/85 md:text-base">
              {diferencial}
            </p>

            <p className="mt-6 text-xs leading-relaxed text-navy/50">
              <span className="font-semibold text-navy/70">{NOME}</span> · SmL
              Comex
            </p>
          </div>

          {/* composição da foto */}
          <figure className="relative lg:-mr-4 xl:-mr-20">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 hidden h-full w-full border border-gold/50 sm:block lg:-left-4 lg:-top-4"
              />

              <span
                aria-hidden="true"
                className="absolute -left-9 top-0 hidden text-[10px] uppercase tracking-[0.35em] text-navy/30 lg:block"
                style={{ writingMode: 'vertical-rl' }}
              >
                Operação internacional
              </span>

              <div className="relative aspect-[3/2] overflow-hidden bg-navy/10">
                <Image
                  src={FOTO}
                  alt="Contêineres empilhados em pátio portuário"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  quality={85}
                  className="object-cover object-center"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent"
                />
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}