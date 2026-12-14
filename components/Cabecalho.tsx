"use client";

import { useEffect, useState } from "react";
import { Menu, X, MapPin, Clock } from "lucide-react";
import { IconeWhatsApp } from "./Icones";
import { LINKS_NAVEGACAO, WHATSAPP_LINK } from "@/lib/contato";

export function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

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

  const solido = rolou || aberto;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
        solido
          ? "fundo-claro bg-areia/95 text-tinta shadow-[0_8px_30px_-12px_rgb(10_92_102/0.35)] backdrop-blur-md"
          : "bg-gradient-to-b from-abismo/70 to-transparent text-areia"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <a
          href="#inicio"
          onClick={() => setAberto(false)}
          className="flex flex-col leading-none"
          aria-label="Casa Cybecka, voltar ao início"
        >
          <span className="font-display text-[1.45rem] font-semibold tracking-tight sm:text-[1.65rem]">
            Casa <em className="destaque font-medium">Cybecka</em>
          </span>
          <span
            className={`mt-1 text-[0.62rem] font-semibold tracking-[0.2em] uppercase sm:text-[0.68rem] ${
              solido ? "text-petroleo-escuro" : "text-areia/85"
            }`}
          >
            A Lagoa Azul · Porto Velho/RO
          </span>
        </a>

        <nav aria-label="Seções do site" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {LINKS_NAVEGACAO.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                    solido ? "hover:bg-petroleo/10" : "hover:bg-areia/15"
                  }`}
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
            className="hidden items-center gap-2 rounded-full bg-sol px-5 py-2.5 text-sm font-bold text-tinta shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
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
            className={`flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              solido ? "border-petroleo-escuro/25 bg-areia" : "border-areia/40 bg-abismo/30"
            }`}
          >
            {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-celular"
        hidden={!aberto}
        className="fundo-claro textura-folhas h-[calc(100svh-4rem)] overflow-y-auto bg-areia text-petroleo-escuro sm:h-[calc(100svh-5rem)] lg:hidden"
      >
        <nav aria-label="Menu principal" className="flex min-h-full flex-col px-6 pt-6 pb-10">
          <ul className="flex flex-col">
            {LINKS_NAVEGACAO.map((link, i) => (
              <li key={link.href} className="border-b border-petroleo-escuro/15">
                <a
                  href={link.href}
                  onClick={() => setAberto(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-[1.9rem] leading-tight text-tinta"
                >
                  <span className="font-sans text-xs font-bold tracking-widest text-petroleo-escuro">
                    0{i + 1}
                  </span>
                  {link.rotulo}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-2 text-sm font-medium text-tinta/80">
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
            className="mt-auto flex items-center justify-center gap-2 rounded-full bg-petroleo-escuro px-6 py-4 text-base font-bold text-areia"
          >
            <IconeWhatsApp className="size-5" />
            Fale conosco pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
