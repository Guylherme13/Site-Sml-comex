import Image from 'next/image';

// Foto da faixa. O arquivo precisa estar em: public/faixa-porto.png
const FOTO = '/faixa-porto.png';

// ---- TEXTOS DA FAIXA ----
const titulo = 'Sua operação internacional organizada, acompanhada e conectada.';
const subtitulo = 'Seu departamento de comércio exterior, do planejamento à execução.';

export default function FaixaFoto() {
    return (
        <section className="relative isolate flex h-[380px] items-end overflow-hidden bg-navy md:h-[520px]">
            <Image
                src={FOTO}
                alt="Terminal de contêineres em operação"
                fill
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* mantém o texto legível sem perder a foto */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/5" />

            <div className="relative mx-auto w-full max-w-6xl px-6 pb-10 md:pb-14">
                <p className="max-w-xl font-display text-lg font-bold leading-snug text-cream md:text-2xl">
                    {titulo}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70">
                    {subtitulo}
                </p>
            </div>
        </section>
    );
}