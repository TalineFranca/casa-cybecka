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
        <div data-revelar>
          <h2
            id="titulo-chegar"
            className="text-[2.15rem] leading-[1.1] font-semibold text-petroleo-escuro sm:text-5xl"
          >
            Como chegar
          </h2>

          <address className="mt-6 flex gap-3 text-lg leading-snug font-semibold text-tinta not-italic">
            <MapPin className="mt-0.5 size-5 shrink-0 text-petroleo-escuro" aria-hidden="true" />
            {ENDERECO}
          </address>

          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-petroleo-escuro px-7 py-4 text-base font-bold text-areia transition-colors hover:bg-abismo sm:w-auto"
          >
            <Navigation className="size-5" aria-hidden="true" />
            Abrir no Maps
          </a>
        </div>

        <div data-revelar className="overflow-hidden rounded-xl bg-petroleo">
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
    </section>
  );
}
