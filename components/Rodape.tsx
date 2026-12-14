import { Clock, MapPin } from "lucide-react";
import { IconeInstagram, IconeWhatsApp } from "./Icones";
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
    <footer className="textura-folhas relative overflow-hidden bg-abismo pt-20 pb-28 text-areia sm:pt-24 sm:pb-12">
      <Onda cor="var(--color-areia-escura)" posicao="topo" variante={3} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl leading-none font-semibold">
              Casa <em className="destaque font-medium text-sol">Cybecka</em>
            </p>
            <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-sol-claro uppercase">
              A Lagoa Azul · Porto Velho/RO
            </p>
            <p className="mt-5 max-w-xs leading-relaxed text-areia/80">
              Balneário e gastrobar em meio à natureza. Um refúgio para passar o dia.
            </p>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-sans text-xs font-bold tracking-[0.2em] text-sol-claro uppercase">
              <Clock className="size-4" aria-hidden="true" />
              Horários
            </h2>
            <ul className="mt-4 space-y-1.5 text-areia/90">
              <li>Sábado: 9h às 17h</li>
              <li>Domingo: 9h às 17h30</li>
            </ul>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-sans text-xs font-bold tracking-[0.2em] text-sol-claro uppercase">
              <MapPin className="size-4" aria-hidden="true" />
              Endereço
            </h2>
            <address className="mt-4 leading-relaxed text-areia/90 not-italic">{ENDERECO}</address>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-sol-claro uppercase">
              Contato
            </h2>
            <ul className="mt-4 space-y-3">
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
          <p>© {new Date().getFullYear()} Casa Cybecka. Todos os direitos reservados.</p>
          <p>Protótipo desenvolvido por Lunia Sites</p>
        </div>
      </div>
    </footer>
  );
}
