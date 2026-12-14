"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Menu, X } from "lucide-react";
import { IconeWhatsApp } from "./Icones";
import { Logo } from "./Logo";
import { LINKS_NAVEGACAO, WHATSAPP_LINK } from "@/lib/contato";

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-petroleo text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-8">
        <a href="#inicio" onClick={() => setAberto(false)} className="block">
          <Logo className="h-14 w-auto sm:h-16" sizes="130px" alt="Casa Cybecka, voltar ao início" preload />
        </a>

        <nav aria-label="Seções do site" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {LINKS_NAVEGACAO.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[1.1875rem] font-bold underline-offset-[6px] hover:underline"
                >
                  {link.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-sol px-5 py-2.5 text-sm font-bold text-tinta transition-colors hover:bg-sol-claro sm:inline-flex"
          >
            <IconeWhatsApp className="size-4" />
            Fale conosco
          </a>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="flex size-11 items-center justify-center rounded-full border border-white/50 xl:hidden"
          >
            {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-celular"
        hidden={!aberto}
        className="fundo-claro h-[calc(100svh-4rem)] overflow-y-auto bg-areia text-tinta sm:h-[calc(100svh-4.5rem)] xl:hidden"
      >
        <nav aria-label="Menu principal" className="flex min-h-full flex-col px-6 pt-4 pb-10">
          <ul className="flex flex-col">
            {LINKS_NAVEGACAO.map((link) => (
              <li key={link.href} className="border-b border-petroleo-escuro/15">
                <a
                  href={link.href}
                  onClick={() => setAberto(false)}
                  className="block py-4 font-display text-[1.6rem] leading-tight font-semibold"
                >
                  {link.rotulo}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-2 text-[0.95rem] text-tinta/80">
            <p className="flex items-center gap-2">
              <Clock className="size-4 text-petroleo-escuro" aria-hidden="true" />
              Sábado e domingo, a partir das 9h
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-petroleo-escuro" aria-hidden="true" />
              Ronaldo Aragão, Porto Velho/RO
            </p>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setAberto(false)}
            className="mt-auto flex items-center justify-center gap-2 rounded-full bg-petroleo-escuro px-6 py-4 text-base font-bold text-white"
          >
            <IconeWhatsApp className="size-5" />
            Fale conosco pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
