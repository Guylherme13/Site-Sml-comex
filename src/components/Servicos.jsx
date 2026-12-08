// ---- O QUE FAZEMOS ----
// Lista unica: o servico e o mesmo para todo cliente.
// O que muda e por onde cada empresa comeca, nao o pacote.

const servicos = [
    {
        titulo: 'Acompanhamento de embarques',
        texto:
            'Monitoramento dos processos, da reserva até a chegada ao destino.',
    },
    {
        titulo: 'Gestão de prazos e documentos',
        texto:
            'Controle de ETD, ETA, free time, devoluções e organização documental.',
    },
    {
        titulo: 'Follow-up operacional',
        texto:
            'Atualizações, acompanhamento de pendências e comunicação com os envolvidos.',
    },
    {
        titulo: 'Relatórios e indicadores',
        texto:
            'Histórico dos processos, identificação de atrasos e pendências recorrentes.',
    },
    {
        titulo: 'Conexões estratégicas',
        texto:
            'Aproximação com agentes de carga, transportadoras e despachantes aduaneiros.',
    },
    {
        titulo: 'Expansão comercial internacional',
        texto:
            'Pesquisa de mercados e destinos, oportunidades comerciais e cotação comparativa de fretes.',
    },
];

export default function Servicos() {
    return (
        <section id="servicos" className="scroll-mt-20 bg-navy py-24 text-cream">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">
                        O que fazemos
                    </p>
                    <h2
                        className="mt-4 font-display text-[1.75rem] font-bold leading-[1.15] tracking-[-0.01em] text-balance md:text-[2.25rem]"
                        style={{ textTransform: 'none' }}
                    >
                        O que fica sob nossa responsabilidade
                    </h2>
                    <p className="mt-5 text-sm leading-relaxed text-cream/60 md:text-base">
                        Seis frentes de trabalho, as mesmas para qualquer cliente. O que
                        muda é por onde a sua empresa começa.
                    </p>
                </div>

                <ul className="mx-auto mt-14 max-w-4xl border-t border-cream/15">
                    {servicos.map((s) => (
                        <li
                            key={s.titulo}
                            className="group grid gap-2 border-b border-cream/15 py-6 sm:grid-cols-[0.9fr_1.1fr] sm:items-baseline sm:gap-8"
                        >
                            <h3
                                style={{ textTransform: 'none' }}
                                className="font-display text-[15px] font-bold leading-snug transition-colors group-hover:text-gold md:text-base"
                            >
                                {s.titulo}
                            </h3>

                            <p className="text-sm leading-relaxed text-cream/60">
                                {s.texto}
                            </p>
                        </li>
                    ))}
                </ul>

                {/* uma vez só, em texto: o ponto de entrada muda, o servico nao */}
                <div className="mx-auto mt-12 max-w-2xl border-t border-cream/15 pt-8">
                    <p className="text-sm leading-relaxed text-cream/60">
                        <span className="font-semibold text-cream">
                            Por onde começar?
                        </span>{' '}
                        Quem já exporta sente mais falta do acompanhamento operacional:
                        prazo, documento e pendência no mesmo lugar. Quem ainda vai começar
                        precisa antes de destino, custo estimado e documentação em ordem. É o
                        mesmo departamento, entrando em um ponto diferente do caminho.
                    </p>
                </div>
            </div>
        </section>
    );
}