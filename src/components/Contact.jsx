import { whatsappLink } from '@/data/site';
import SectionHeading from './SectionHeading';
import QualificadorWhatsApp from './QualificadorWhatsApp';

// ---- CONTATO: edite o e-mail aqui ----
const EMAIL = 'smlcomexsolutions@gmail.com';

export default function Contact() {
  return (
    <section
      id="contato"
      className="scroll-mt-20 border-t border-gold/25 bg-navy py-24 text-cream"
    >
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          tone="light"
          kicker="Contato"
          title="Qual é o próximo passo da sua empresa no comércio exterior?"
          lead="Responda três perguntas rápidas e a conversa já começa pelo ponto certo. Ou chame direto, se preferir."
        />

        <QualificadorWhatsApp />

        {/* saída rápida para quem não quer responder nada */}
        <p className="mt-6 text-sm text-cream/50">
          Prefere conversar sem responder?{' '}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold underline-offset-4 hover:underline"
          >
            Chame no WhatsApp
          </a>{' '}
          ou escreva para{' '}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-cream/80 underline-offset-4 hover:underline"
          >
            {EMAIL}
          </a>
          .
        </p>
      </div>
    </section>
  );
}