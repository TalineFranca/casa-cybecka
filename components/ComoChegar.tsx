import { MapPin, Navigation } from "lucide-react";
import { ENDERECO, MAPS_EMBED, MAPS_LINK } from "@/lib/contato";

export function ComoChegar() {
  return (
    <section
      id="como-chegar"
      aria-labelledby="titulo-chegar"
      className="fundo-claro relative bg-areia-escura pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
        <div>
          <p data-revelar className="text-xs font-bold tracking-[0.22em] text-petroleo-escuro uppercase">
            05 · Como chegar
          </p>
          <h2
            id="titulo-chegar"
            data-revelar
            className="mt-3 text-[2.25rem] leading-[1.05] font-medium text-petroleo-escuro sm:text-5xl"
          >
            Pertinho da cidade, <em className="destaque text-folha">longe da rotina</em>
          </h2>

          <address
            data-revelar
            className="mt-7 flex gap-4 rounded-[1.75rem] rounded-tl-md bg-areia p-5 not-italic shadow-[0_16px_40px_-24px_rgb(19_48_46/0.5)]"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl rounded-br-md bg-petroleo-escuro text-sol">
              <MapPin className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-bold tracking-[0.18em] text-petroleo-escuro uppercase">
                Endereço
              </span>
              <span className="mt-1 block text-lg leading-snug font-semibold text-tinta">
                {ENDERECO}
              </span>
            </span>
          </address>

          <a
            data-revelar
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-petroleo-escuro px-7 py-4 text-base font-bold text-areia transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            <Navigation className="size-5" aria-hidden="true" />
            Abrir no Maps
          </a>
        </div>

        <div data-revelar="zoom" className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rotate-[-2deg] rounded-[2.5rem] rounded-tr-[6rem] border-2 border-dashed border-petroleo/40 sm:-inset-3"
          />
          <div className="relative overflow-hidden rounded-[2.25rem] rounded-tr-[5.5rem] bg-petroleo shadow-[0_24px_60px_-28px_rgb(7_63_70/0.7)]">
            <iframe
              title={`Mapa com a localização da Casa Cybecka: ${ENDERECO}`}
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/5] w-full border-0 sm:aspect-[16/11]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
