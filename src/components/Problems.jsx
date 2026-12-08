// ---- DORES: texto da apresentação atualizada da SmL Comex ----
const dores = [
  {
    titulo: 'Dificuldade no acompanhamento das operações',
    texto:
      'Falta de visibilidade sobre embarques, etapas e andamento dos processos.',
  },
  {
    titulo: 'Falta de organização e controle',
    texto:
      'Prazos, documentos, atualizações e informações sem acompanhamento centralizado.',
  },
  {
    titulo: 'Dificuldade em encontrar parceiros estratégicos',
    texto:
      'Necessidade de conexões com agentes de carga, transportadoras e despachantes.',
  },
  {
    titulo: 'Falta de direcionamento operacional',
    texto:
      'Dúvidas sobre procedimentos, documentação e etapas necessárias para atuar no Comércio Exterior.',
  },
  {
    titulo: 'Dificuldade para iniciar ou expandir no mercado internacional',
    texto:
      'Falta de informações sobre mercados, destinos e oportunidades comerciais.',
  },
];

const abertura =
  'Sua empresa quer atuar no mercado internacional, mas não sabe por onde começar?';

const contraponto = 'Ou já atua, mas precisa de mais controle e organização?';

// etiqueta dourada que aparece em cima da lista de dificuldades
const chamada = 'Sua empresa sofre com:';

export default function Problems() {
  return (
    <section id="dores" className="scroll-mt-20 border-b border-navy/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_1.1fr] lg:gap-20">
          {/* coluna esquerda: fica fixa enquanto as dores passam */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              O ponto de partida
            </p>

            <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-navy md:text-3xl">
              {abertura}
            </h2>

            <p className="mt-4 border-l-2 border-gold pl-4 font-display text-lg font-bold leading-snug text-navy md:text-xl">
              {contraponto}
            </p>
          </div>

          {/* coluna direita: etiqueta + as cinco dores */}
          <div>
            <p className="pb-4 text-[10px] uppercase tracking-[0.3em] text-gold">
              {chamada}
            </p>

            <ol className="divide-y divide-navy/10 border-t border-navy/10">
              {dores.map((d, i) => (
                <li key={d.titulo} className="flex gap-6 py-7 first:pt-6">
                  <span
                    className="mt-0.5 font-display text-sm font-bold tabular-nums text-gold"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-navy md:text-lg">
                      {d.titulo}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/65">
                      {d.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}