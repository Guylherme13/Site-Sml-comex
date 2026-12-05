import SectionHeading from './SectionHeading';

// ---- LINHA DO TEMPO DE UM EMBARQUE ----
// Os marcadores de tempo (D–20, D–12...) são ilustrativos.
const etapas = [
  {
    quando: 'D–20',
    titulo: 'Cotação e reserva de espaço',
    texto:
      'Reserva confirmada por e-mail, com o prazo de cada documento guardado só na memória de quem acompanha.',
  },
  {
    quando: 'D–12',
    titulo: 'Documentação da exportação',
    texto:
      'Arquivos circulando entre e-mail e WhatsApp, sem checklist, sem responsável e sem data.',
  },
  {
    quando: 'ETD',
    titulo: 'Embarque',
    texto:
      'A data do embarque descoberta no dia — ou depois dele, quando o problema já apareceu.',
  },
  {
    quando: 'ETA',
    titulo: 'Chegada e desembaraço',
    texto:
      'Free time estourando e demurrage chegando na fatura sem ninguém ter visto o prazo passar.',
  },
];

const fecho =
  'Com acompanhamento, essas quatro etapas são antecipadas: você sabe o que vence, o que falta e o que depende de quem — antes de virar problema.';

export default function BeforeAfter() {
  return (
    <section id="linha-do-tempo" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          kicker="Na prática"
          title="Um embarque, do começo ao fim"
          lead="O caminho de uma carga exportadora. Em cada etapa, o que costuma passar em branco."
        />

        <ol className="mt-12">
          {etapas.map((e, i) => (
            <li key={e.titulo} className="flex gap-6 pb-9 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-cream text-[11px] font-bold tracking-wide text-navy">
                  {e.quando}
                </span>
                {i < etapas.length - 1 && (
                  <span
                    className="mt-2 w-px flex-1 bg-navy/20"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="flex-1 pt-1.5">
                <h3
                  style={{ textTransform: 'none' }}
                  className="font-display text-base font-bold leading-snug text-navy md:text-lg"
                >
                  {e.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/75 md:text-[15px]">
                  {e.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 border-l-2 border-gold pl-5 text-sm font-medium leading-relaxed text-navy md:text-base">
          {fecho}
        </p>

        {/* Para quem ainda não exporta: entra depois do fecho, como segundo caminho */}
        <div className="mt-8 border-t border-navy/15 pt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-navy/50">
            Para quem ainda não exporta
          </p>
          <p className="mt-2 text-sm leading-relaxed text-navy/75 md:text-[15px]">
            O trabalho começa antes da primeira etapa: definir destino, estimar
            custo e preparar a documentação. O acompanhamento entra no
            planejamento, não no embarque.
          </p>
        </div>
      </div>
    </section>
  );
}