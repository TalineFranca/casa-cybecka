import {
  Armchair,
  Ban,
  Check,
  ConciergeBell,
  Handbag,
  HandCoins,
  LifeBuoy,
  PawPrint,
  Salad,
  Speaker,
  Utensils,
  WavesHorizontal,
  WavesLadder,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Onda } from "./Onda";

type Regra = { Icone: LucideIcon; titulo: string; texto: string };

const permitido: Regra[] = [
  {
    Icone: Salad,
    titulo: "Trazer seus alimentos",
    texto: "Com a entrada com alimentação, de R$ 35 por pessoa.",
  },
  {
    Icone: PawPrint,
    titulo: "Vir com o seu pet",
    texto: "Ele é bem-vindo nas áreas externas.",
  },
  {
    Icone: ConciergeBell,
    titulo: "Serviço de mesa",
    texto: "Nas áreas com mesas e cadeiras.",
  },
  {
    Icone: LifeBuoy,
    titulo: "Boia ou colete",
    texto: "Recomendados para quem não sabe nadar.",
  },
];

const naoPermitido: Regra[] = [
  {
    Icone: Speaker,
    titulo: "Bebidas, geleiras, cooler e caixa de som",
    texto: "As bebidas ficam por conta do nosso bar.",
  },
  {
    Icone: Utensils,
    titulo: "Louças perto da lagoa e da piscina",
    texto: "Para evitar acidentes com cacos na área de banho.",
  },
  {
    Icone: Armchair,
    titulo: "Mesas no deck, na calçada e na beira da lagoa",
    texto: "Esses espaços ficam livres para circulação.",
  },
  {
    Icone: PawPrint,
    titulo: "Pets na parte interna do restaurante",
    texto: "Por higiene, eles ficam nas áreas externas.",
  },
  {
    Icone: WavesHorizontal,
    titulo: "Serviço de mesa na área de banho",
    texto: "O atendimento acontece apenas onde há mesas e cadeiras.",
  },
  {
    Icone: Handbag,
    titulo: "Pertences guardando mesa",
    texto: "Não deixe objetos nas mesas sem estar consumindo.",
  },
];

function ItemRegra({ regra, tipo, indice }: { regra: Regra; tipo: "sim" | "nao"; indice: number }) {
  const { Icone } = regra;
  const sim = tipo === "sim";
  return (
    <li
      data-revelar
      style={{ "--atraso": `${indice * 70}ms` } as React.CSSProperties}
      className="flex gap-4 py-4"
    >
      <span
        className={`relative flex size-12 shrink-0 items-center justify-center rounded-2xl ${
          sim ? "rounded-tl-md bg-folha text-areia" : "rounded-tr-md bg-areia text-argila"
        }`}
      >
        <Icone className="size-6" aria-hidden="true" strokeWidth={1.8} />
        <span
          className={`absolute -right-1.5 -bottom-1.5 flex size-5 items-center justify-center rounded-full ring-2 ${
            sim ? "bg-sol text-tinta ring-folha-clara" : "bg-argila text-areia ring-sol-claro"
          }`}
        >
          {sim ? (
            <Check className="size-3" strokeWidth={3.5} aria-hidden="true" />
          ) : (
            <Ban className="size-3" strokeWidth={3} aria-hidden="true" />
          )}
        </span>
      </span>
      <div>
        <h4 className="leading-snug font-bold text-tinta">{regra.titulo}</h4>
        <p className="mt-0.5 text-[0.95rem] leading-relaxed text-tinta/75">{regra.texto}</p>
      </div>
    </li>
  );
}

function DiagramaProfundidade() {
  return (
    <svg
      viewBox="0 0 400 215"
      role="img"
      aria-labelledby="diagrama-titulo diagrama-descricao"
      className="h-auto w-full"
    >
      <title id="diagrama-titulo">Profundidade da lagoa e da piscina</title>
      <desc id="diagrama-descricao">
        Corte ilustrativo: a lagoa começa rasa e chega a 6 metros na parte mais funda; a piscina tem
        1,40 metro.
      </desc>
      <defs>
        <linearGradient id="agua-funda" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14A3B8" />
          <stop offset="0.5" stopColor="#0E8A98" />
          <stop offset="1" stopColor="#073F46" />
        </linearGradient>
      </defs>
      <rect x="0" y="34" width="400" height="181" rx="14" fill="#3E6B2F" opacity="0.18" />
      <path
        d="M0 34 H286 C276 66 254 124 218 176 C198 200 166 202 140 184 C108 156 80 76 40 56 C26 50 12 48 0 48 Z"
        fill="url(#agua-funda)"
      />
      <path
        d="M0 34 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"
        fill="none"
        stroke="#0A5C66"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="312" y="34" width="78" height="37" rx="3" fill="#14A3B8" />
      <rect x="312" y="34" width="78" height="37" rx="3" fill="none" stroke="#0A5C66" strokeWidth="2" />

      <g stroke="#F6EFE3" strokeWidth="2" strokeLinecap="round">
        <line x1="170" y1="44" x2="170" y2="186" strokeDasharray="4 5" />
        <path d="M164 50 L170 42 L176 50" fill="none" />
        <path d="M164 180 L170 188 L176 180" fill="none" />
      </g>
      <text x="236" y="176" fill="#0A5C66" fontSize="24" fontWeight="800">
        6 m
      </text>
      <text x="236" y="194" fill="#13302E" fontSize="12" fontWeight="600">
        na parte mais funda
      </text>
      <text x="2" y="22" fill="#13302E" fontSize="13" fontWeight="700">
        Lagoa · parte rasa
      </text>
      <text x="312" y="22" fill="#13302E" fontSize="13" fontWeight="700">
        Piscina
      </text>
      <text x="312" y="92" fill="#0A5C66" fontSize="18" fontWeight="800">
        1,40 m
      </text>
    </svg>
  );
}

export function AntesDeVir() {
  return (
    <section
      id="antes-de-vir"
      aria-labelledby="titulo-antes"
      className="fundo-claro relative overflow-x-clip bg-areia pt-14 pb-28 sm:pt-20 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p data-revelar className="text-xs font-bold tracking-[0.22em] text-folha uppercase">
            04 · Antes de vir
          </p>
          <h2
            id="titulo-antes"
            data-revelar
            className="mt-3 text-[2.25rem] leading-[1.05] font-medium text-petroleo-escuro sm:text-5xl"
          >
            Combinados para um dia <em className="destaque text-folha">tranquilo</em>
          </h2>
          <p data-revelar className="mt-5 text-lg leading-relaxed text-tinta/85">
            Algumas orientações simples para que todo mundo aproveite o espaço com conforto e
            segurança.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          <div
            data-revelar="esquerda"
            className="rounded-[2rem] rounded-tl-[4.5rem] bg-folha-clara p-6 sm:p-8"
          >
            <h3 className="flex items-center gap-3 text-2xl text-folha">
              <span className="rounded-full bg-folha px-3 py-1 font-sans text-xs font-bold tracking-[0.16em] text-areia uppercase">
                Permitido
              </span>
              <span className="italic">pode ficar à vontade</span>
            </h3>
            <ul className="mt-4 divide-y divide-folha/15">
              {permitido.map((regra, i) => (
                <ItemRegra key={regra.titulo} regra={regra} tipo="sim" indice={i} />
              ))}
            </ul>
          </div>

          <div
            data-revelar="direita"
            className="rounded-[2rem] rounded-br-[4.5rem] bg-sol-claro p-6 sm:p-8"
          >
            <h3 className="flex items-center gap-3 text-2xl text-argila">
              <span className="rounded-full bg-argila px-3 py-1 font-sans text-xs font-bold tracking-[0.16em] text-areia uppercase">
                Não permitido
              </span>
              <span className="italic">para o bem de todos</span>
            </h3>
            <ul className="mt-4 grid divide-y divide-argila/15 sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {naoPermitido.map((regra, i) => (
                <ItemRegra key={regra.titulo} regra={regra} tipo="nao" indice={i} />
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          <div
            data-revelar
            className="flex flex-col gap-5 rounded-[2rem] bg-petroleo-escuro p-6 text-areia sm:p-8"
          >
            <h3 className="text-2xl">
              No restaurante, <em className="destaque text-sol">sem comandas</em>
            </h3>
            <div className="flex gap-4">
              <HandCoins className="mt-0.5 size-6 shrink-0 text-sol" aria-hidden="true" />
              <p className="leading-relaxed text-areia/90">
                Não trabalhamos com comandas: o pagamento é feito junto com o pedido.
              </p>
            </div>
            <div className="flex gap-4">
              <Armchair className="mt-0.5 size-6 shrink-0 text-sol" aria-hidden="true" />
              <p className="leading-relaxed text-areia/90">
                Os pedidos no restaurante são feitos somente com mesa disponível. Como há rotatividade,
                pedimos que ninguém deixe pertences nas mesas sem estar consumindo.
              </p>
            </div>
          </div>

          <div
            data-revelar
            className="rounded-[2rem] rounded-tr-[4.5rem] border-2 border-petroleo/30 bg-white/60 p-6 sm:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-center">
              <div>
                <h3 className="flex items-center gap-3 text-2xl text-petroleo-escuro">
                  <LifeBuoy className="size-7 text-argila" aria-hidden="true" />
                  Segurança na água
                </h3>
                <p className="mt-3 leading-relaxed text-tinta/85">
                  A lagoa tem partes rasas, mas chega a <strong>6 metros</strong> na parte mais funda.
                  Para quem não sabe nadar, recomendamos <strong>boia ou colete</strong>.
                </p>
                <p className="mt-3 flex items-center gap-2 leading-relaxed text-tinta/85">
                  <WavesLadder className="size-5 shrink-0 text-petroleo-escuro" aria-hidden="true" />
                  <span>
                    A piscina tem <strong>1,40 m</strong> de profundidade.
                  </span>
                </p>
              </div>
              <DiagramaProfundidade />
            </div>
          </div>
        </div>
      </div>

      <Onda cor="var(--color-areia-escura)" variante={2} />
    </section>
  );
}
