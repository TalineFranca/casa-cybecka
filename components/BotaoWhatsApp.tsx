import { IconeWhatsApp } from "./Icones";
import { WHATSAPP_LINK } from "@/lib/contato";

export function BotaoWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Casa Cybecka no WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-[#1B8F4D] text-white shadow-md transition-colors hover:bg-[#157540] sm:right-6 sm:bottom-6"
    >
      <IconeWhatsApp className="size-7" />
    </a>
  );
}
