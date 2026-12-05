// Cabeçalho padrão de seção.
// Use em todas as seções para manter o mesmo ritmo de leitura.
// tone="light" quando a seção tiver fundo escuro (navy).

export default function SectionHeading({ kicker, title, lead, tone = 'dark' }) {
    const isLight = tone === 'light';

    return (
        <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">
                {kicker}
            </p>

            <h2
                className={`mt-5 font-display text-[1.8rem] font-bold leading-[1.06] tracking-[-0.02em] md:text-[2.6rem] ${isLight ? 'text-cream' : 'text-navy'
                    }`}
            >
                {title}
            </h2>

            {lead && (
                <p
                    className={`mt-5 max-w-xl text-sm leading-relaxed md:text-[15px] ${isLight ? 'text-cream/70' : 'text-navy/70'
                        }`}
                >
                    {lead}
                </p>
            )}
        </div>
    );
}