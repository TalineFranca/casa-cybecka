import { IconeWhatsApp } from "./Icones";
import { WHATSAPP_LINK } from "@/lib/contato";

export function BotaoWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Casa Cybecka no WhatsApp"
      className="pulso-whatsapp fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-[#1B8F4D] text-white shadow-[0_12px_28px_-8px_rgb(0_0_0/0.5)] ring-2 ring-white/80 transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16"
    >
      <IconeWhatsApp className="size-7 sm:size-8" />
    </a>
  );
}
