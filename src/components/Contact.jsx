import Section from './Section';
import { contact, whatsappLink } from '@/data/site';

// ETAPA 1: contato por links diretos (WhatsApp e e-mail).
// ETAPA 3 (próxima): aqui entra o formulário que grava no banco de dados.
export default function Contact() {
  return (
    <Section id="contato" dark title="Vamos organizar seus embarques?" intro="Conte rapidamente como é a sua operação. Respondemos direto, sem burocracia.">
      <div className="flex flex-wrap gap-4">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
           className="rounded bg-gold px-6 py-3 font-semibold text-navy hover:bg-cream">Chamar no WhatsApp</a>
        <a href={`mailto:${contact.email}`} className="rounded border border-gold px-6 py-3 text-gold hover:bg-gold hover:text-navy">
          {contact.email}
        </a>
      </div>
    </Section>
  );
}
