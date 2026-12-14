import { ArrowDown, Sun } from "lucide-react";
import { Foto } from "./Foto";
import { Onda } from "./Onda";
import { Selo } from "./Selo";
import { IconeWhatsApp } from "./Icones";
import { WHATSAPP_LINK } from "@/lib/contato";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-abismo text-areia"
    >
      <Foto
        arquivo="hero.jpg"
        alt="Vista da lagoa azul da Casa Cybecka cercada pela mata"
        rotulo="lagoa azul em destaque, vista ampla"
        preload
        tom="escuro"
        rotuloNoTopo
        className="absolute! inset-0 -z-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(7_63_70/0.55)_0%,rgb(7_63_70/0.15)_35%,rgb(7_63_70/0.55)_62%,rgb(7_63_70/0.92)_100%)]"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pt-28 pb-24 sm:px-8 sm:pb-32 lg:pb-36">
        <Selo className="flutuar mb-6 size-24 self-end sm:size-28 lg:absolute lg:top-32 lg:right-12 lg:size-32" />

        <p
          data-revelar
          className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-areia/30 bg-abismo/40 px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur-sm"
        >
          Balneário e gastrobar
        </p>

        <h1
          id="titulo-hero"
          data-revelar
          className="max-w-3xl text-[2.6rem] leading-[1.02] font-medium sm:text-6xl lg:text-7xl"
          style={{ "--atraso": "80ms" } as React.CSSProperties}
        >
          Um refúgio <em className="destaque text-sol">paradisíaco</em> em meio à natureza
        </h1>

        <p
          data-revelar
          className="mt-5 max-w-xl text-base leading-relaxed text-areia/90 sm:text-lg"
          style={{ "--atraso": "160ms" } as React.CSSProperties}
        >
          Uma lagoa de água azul cercada pela mata, deck para tomar sol, piscina e uma cozinha
          caprichada com bar aberto o dia inteiro. Venha passar o dia com quem você gosta, sem
          pressa.
        </p>

        <p
          data-revelar
          className="mt-6 flex w-fit items-center gap-3 rounded-2xl bg-areia/10 py-2.5 pr-5 pl-2.5 ring-1 ring-areia/25 backdrop-blur-sm"
          style={{ "--atraso": "240ms" } as React.CSSProperties}
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-sol text-tinta">
            <Sun className="size-5" aria-hidden="true" />
          </span>
          <span className="text-sm leading-tight font-semibold sm:text-base">
            Sábado e domingo, das 9h às 17h
          </span>
        </p>

        <div
          data-revelar
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ "--atraso": "320ms" } as React.CSSProperties}
        >
          <a
            href="#visita"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sol px-7 py-4 text-base font-bold text-tinta shadow-[0_10px_30px_-10px_rgb(244_178_62/0.7)] transition-transform hover:-translate-y-0.5"
          >
            Planeje sua visita
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-areia/70 px-7 py-3.5 text-base font-bold text-areia transition-colors hover:bg-areia hover:text-petroleo-escuro"
          >
            <IconeWhatsApp className="size-5" />
            Chamar no WhatsApp
          </a>
        </div>
      </div>

      <Onda cor="var(--color-areia)" variante={1} />
    </section>
  );
}
