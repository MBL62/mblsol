import { MessageCircle } from "@/components/Icons";
import { buildWhatsAppUrl } from "@/lib/siteData";

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chatear por WhatsApp con MBL Soluciones Integrales"
    >
      <MessageCircle size={20} />
      <span>¡Conversemos!</span>
    </a>
  );
}
