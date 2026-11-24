import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/data/site';

// Botão flutuante, sempre visível no canto da tela.
export default function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
       className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gold text-navy shadow-lg hover:bg-cream">
      <MessageCircle size={26} />
    </a>
  );
}
