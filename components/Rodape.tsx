import { Clock, MapPin } from "lucide-react";
import { IconeInstagram, IconeWhatsApp } from "./Icones";
import { Logo } from "./Logo";
import { Onda } from "./Onda";
import {
  ENDERECO,
  INSTAGRAM_LINK,
  INSTAGRAM_USUARIO,
  WHATSAPP_EXIBICAO,
  WHATSAPP_LINK,
} from "@/lib/contato";

export function Rodape() {
  return (
    <footer className="text-areia">
      <div className="relative bg-petroleo pt-16 pb-10 sm:pt-20">
        <Onda cor="var(--color-areia-escura)" posicao="topo" variante={3} />
        <div className="mx-auto flex max-w-6xl justify-center px-5 sm:px-8">
          <Logo className="w-[min(72vw,22rem)]" sizes="(min-width: 640px) 352px, 72vw" />
        </div>
      </div>

      <div className="bg-abismo pt-12 pb-28 sm:pb-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className="flex items-center gap-2 font-sans text-sm font-bold text-sol-claro">
                <Clock className="size-4" aria-hidden="true" />
                Horários
              </h2>
              <ul className="mt-3 space-y-1.5 text-areia/90">
                <li>Sábado: 9h às 17h</li>
                <li>Domingo: 9h às 17h30</li>
              </ul>
            </div>

            <div>
              <h2 className="flex items-center gap-2 font-sans text-sm font-bold text-sol-claro">
                <MapPin className="size-4" aria-hidden="true" />
                Endereço
              </h2>
              <address className="mt-3 leading-relaxed text-areia/90 not-italic">{ENDERECO}</address>
            </div>

            <div>
              <h2 className="font-sans text-sm font-bold text-sol-claro">Contato</h2>
              <ul className="mt-3 space-y-3">
                <li>
                  <a
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
                  >
                    <IconeInstagram className="size-5 text-sol" />
                    {INSTAGRAM_USUARIO}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
                  >
                    <IconeWhatsApp className="size-5 text-sol" />
                    {WHATSAPP_EXIBICAO}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-areia/15 pt-6 text-sm text-areia/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Casa Cybecka · desde 2024</p>
            <p>Protótipo desenvolvido por Lunia Sites</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
