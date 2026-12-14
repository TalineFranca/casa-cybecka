import { ArrowDown, Sun } from "lucide-react";
import { Foto } from "./Foto";
import { Onda } from "./Onda";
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
        rotulo="vista da lagoa azul"
        preload
        tom="escuro"
        rotuloNoTopo
        className="absolute! inset-0 -z-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(7_63_70/0.1)_0%,rgb(7_63_70/0.25)_45%,rgb(7_63_70/0.85)_100%)]"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pt-32 pb-24 sm:px-8 sm:pb-32 lg:pb-36">
        <p className="mb-4 text-base font-semibold text-areia/90">
          Balneário e gastrobar · desde 2024
        </p>

        <h1
          id="titulo-hero"
          className="max-w-3xl text-[2.2rem] leading-[1.1] font-semibold sm:text-5xl lg:text-6xl"
        >
          Um refúgio <em className="destaque text-sol">paradisíaco</em> em meio à natureza
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-areia/90 sm:text-lg">
          Lagoa azul, deck, piscina e mata em Porto Velho, com restaurante e bar funcionando o dia
          todo.
        </p>

        <p className="mt-6 flex items-center gap-2.5 text-base font-semibold sm:text-lg">
          <Sun className="size-5 text-sol" aria-hidden="true" />
          Sábado e domingo, das 9h às 17h
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#visita"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sol px-7 py-4 text-base font-bold text-tinta transition-colors hover:bg-sol-claro"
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
