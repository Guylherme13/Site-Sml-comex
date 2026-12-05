import SectionHeading from './SectionHeading';

// ---- PASSOS: edite os textos aqui ----
// São as etapas do trabalho, não os serviços (esses ficam em Servicos.jsx).

const passos = [
  {
    numero: '01',
    titulo: 'Diagnóstico',
    texto:
      'Entendemos o que sua empresa vende, para onde quer crescer e onde a operação trava hoje.',
  },
  {
    numero: '02',
    titulo: 'Plano de trabalho',
    texto:
      'Fica definido o que será acompanhado, com prazos, documentos e responsáveis.',
  },
  {
    numero: '03',
    titulo: 'Acompanhamento',
    texto:
      'Cada embarque conferido do início ao fim, com etapa e vencimento à vista.',
  },
  {
    numero: '04',
    titulo: 'Revisão periódica',
    texto:
      'A cada período, você recebe o histórico dos processos e as pendências que se repetem.',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-20 bg-cream py-24 text-navy"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Como funciona"
          title="Do primeiro diagnóstico ao embarque acompanhado"
          lead="Quatro passos, do primeiro contato à rotina de acompanhamento."
        />

        {/* trilha fora do <ol>: só <li> pode ficar dentro de uma lista */}
        <div className="relative mt-14 lg:mt-16">
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-0 hidden h-px bg-navy/15 lg:block"
          />

          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {passos.map((p, i) => (
              <li key={p.numero} className="relative lg:pt-9">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 hidden h-[7px] w-[7px] -translate-y-1/2 rounded-full lg:block ${i === 0 ? 'bg-gold' : 'bg-navy/30'
                    }`}
                />

                <span
                  className="font-display text-4xl font-bold leading-none text-navy/20"
                  aria-hidden="true"
                >
                  {p.numero}
                </span>

                <h3
                  style={{ textTransform: 'none' }}
                  className="mt-4 font-display text-base font-bold leading-snug md:text-lg"
                >
                  {p.titulo}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-navy/65">
                  {p.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-navy/10 pt-6 text-sm">
          <span className="text-navy/55">
            Quer ver isso aplicado à sua empresa?
          </span>
          <a
            href="#contato"
            className="font-semibold text-navy underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            Comece por três perguntas →
          </a>
        </div>
      </div>
    </section>
  );
}