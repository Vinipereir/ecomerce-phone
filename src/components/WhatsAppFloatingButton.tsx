import { MessageCircle } from 'lucide-react';
import { whatsappNumber } from '../data/mockData';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá, quero falar com a NT CELL.')}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex min-h-12 items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-2xl transition hover:scale-105"
      aria-label="Chamar no WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
