// ---- FECHAMENTO ----
// Bloco visual: a frase que fecha o argumento antes do Contato.
// O arquivo precisa estar em public/

const FOTO = '/tira-03.png';

export default function TiraImagens() {
    return (
        <section
            aria-label="Operação portuária"
            className="overflow-hidden bg-navy text-cream"
        >
            <div className="grid lg:grid-cols-2">
                {/* texto: alinhado com a grade do conteúdo */}
                <div className="order-2 flex items-center px-6 py-12 md:py-14 lg:order-1">
                    <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-10 xl:mr-16">
                        <p
                            style={{ textTransform: 'none' }}
                            className="font-display text-[1.4rem] font-bold leading-[1.2] tracking-[-0.01em] md:text-[1.75rem]"
                        >
                            Ninguém deveria descobrir um problema de embarque pela fatura.
                        </p>

                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65 md:text-[15px]">
                            Por isso, com a{' '}
                            <span className="font-semibold text-cream">SML</span>, o controle
                            vem antes do problema: cada etapa tem prazo, responsável e
                            registro.
                        </p>

                        <span
                            aria-hidden="true"
                            className="mt-7 block h-px w-12 bg-gold/60"
                        />
                    </div>
                </div>

                {/* foto: metade da tela, altura controlada */}
                <figure className="relative order-1 h-[200px] sm:h-[260px] lg:order-2 lg:h-[320px] xl:h-[360px]">
                    <img
                        src={FOTO}
                        alt="Navio cargueiro atracado sob os guindastes do terminal"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />

                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-navy via-navy/10 to-transparent lg:block"
                    />

                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy via-navy/45 to-transparent"
                    />

                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-gold/40 lg:block"
                    />
                </figure>
            </div>
        </section>
    );
}