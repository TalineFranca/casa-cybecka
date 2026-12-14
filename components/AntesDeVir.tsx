import {
  Armchair,
  Backpack,
  CalendarX,
  Check,
  ConciergeBell,
  Info,
  LifeBuoy,
  PawPrint,
  ReceiptText,
  Refrigerator,
  Sandwich,
  Speaker,
  UtensilsCrossed,
  Wallet,
  Waves,
  Wine,
  X,
  type LucideIcon,
} from "lucide-react";
import { Onda } from "./Onda";

type Item = { texto: string; Icone: LucideIcon };

type Grupo = {
  titulo: string;
  Marca: LucideIcon;
  corTitulo: string;
  corIcone: string;
  itens: Item[];
};

const grupos: Grupo[] = [
  {
    titulo: "Pode",
    Marca: Check,
    corTitulo: "text-folha",
    corIcone: "text-folha",
    itens: [
      { texto: "Trazer alimentos (entrada de R$ 35)", Icone: Sandwich },
      { texto: "Usar boia ou colete", Icone: LifeBuoy },
      { texto: "Serviço de mesa no restaurante", Icone: ConciergeBell },
    ],
  },
  {
    titulo: "Não pode",
    Marca: X,
    corTitulo: "text-argila",
    corIcone: "text-argila",
    itens: [
      { texto: "Bebidas de fora", Icone: Wine },
      { texto: "Cooler ou geleira", Icone: Refrigerator },
      { texto: "Caixa de som", Icone: Speaker },
      { texto: "Louça perto da lagoa e da piscina", Icone: UtensilsCrossed },
      { texto: "Mesas no deck e na calçada", Icone: Armchair },
      { texto: "Pets dentro do restaurante", Icone: PawPrint },
      { texto: "Serviço de mesa na área de banho", Icone: Waves },
      { texto: "Deixar pertences sem consumir", Icone: Backpack },
    ],
  },
  {
    titulo: "Bom saber",
    Marca: Info,
    corTitulo: "text-petroleo-escuro",
    corIcone: "text-petroleo-escuro",
    itens: [
      { texto: "Sem comanda: paga ao pedir", Icone: ReceiptText },
      { texto: "Sem reserva antecipada", Icone: CalendarX },
      { texto: "Pagamento só no local", Icone: Wallet },
    ],
  },
];

function DiagramaProfundidade() {
  return (
    <svg
      viewBox="0 0 400 225"
      role="img"
      aria-labelledby="diagrama-titulo diagrama-descricao"
      className="h-auto w-full"
    >
      <title id="diagrama-titulo">Profundidade da lagoa e da piscina</title>
      <desc id="diagrama-descricao">
        Corte ilustrativo: a lagoa começa rasa e chega a 6 metros na parte mais funda; a piscina tem
        1,40 metro.
      </desc>
      <rect x="0" y="36" width="400" height="189" fill="#3E6B2F" opacity="0.14" />
      <path
        d="M0 36 H286 C276 68 254 126 218 178 C198 202 166 204 140 186 C108 158 80 78 40 58 C26 52 12 50 0 50 Z"
        fill="#0B919D"
      />
      <rect x="312" y="36" width="88" height="37" fill="#0B919D" />
      <g stroke="#F6EFE3" strokeWidth="2" strokeLinecap="round">
        <line x1="170" y1="46" x2="170" y2="188" strokeDasharray="4 5" />
        <path d="M164 52 L170 44 L176 52" fill="none" />
        <path d="M164 182 L170 190 L176 182" fill="none" />
      </g>
      <text x="234" y="180" fill="#0A5C66" fontSize="26" fontWeight="800">
        6 m
      </text>
      <text x="234" y="200" fill="#13302E" fontSize="15" fontWeight="600">
        na parte mais funda
      </text>
      <text x="0" y="24" fill="#13302E" fontSize="16" fontWeight="700">
        Lagoa · parte rasa
      </text>
      <text x="312" y="24" fill="#13302E" fontSize="16" fontWeight="700">
        Piscina
      </text>
      <text x="312" y="98" fill="#0A5C66" fontSize="22" fontWeight="800">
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
        <div
          data-revelar
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12"
        >
          <h2
            id="titulo-antes"
            className="shrink-0 text-[2.15rem] leading-[1.1] font-semibold text-petroleo-escuro sm:text-5xl"
          >
            Antes de vir
          </h2>
          <p className="max-w-sm text-lg leading-relaxed text-tinta/85">
            Algumas orientações para todo mundo aproveitar com conforto e segurança.
          </p>
        </div>

        <div className="mt-10 sm:mt-14">
          {grupos.map(({ titulo, Marca, corTitulo, corIcone, itens }) => (
            <div
              key={titulo}
              data-revelar
              className="grid gap-6 border-t border-petroleo-escuro/15 py-8 sm:py-10 lg:grid-cols-[12rem_1fr] lg:gap-10"
            >
              <h3 className={`flex items-center gap-2 self-start text-2xl font-semibold ${corTitulo}`}>
                <Marca aria-hidden="true" className="size-6" strokeWidth={2.4} />
                {titulo}
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {itens.map(({ texto, Icone }) => (
                  <li key={texto} className="flex flex-col gap-3">
                    <Icone aria-hidden="true" className={`size-8 ${corIcone}`} strokeWidth={1.6} />
                    <p className="leading-snug font-semibold text-tinta">{texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          data-revelar
          className="mt-2 grid gap-8 border-t-2 border-dotted border-petroleo-escuro/35 pt-10 sm:mt-4 sm:pt-12 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14"
        >
          <div>
            <h3 className="text-2xl font-semibold text-petroleo-escuro">Segurança na água</h3>
            <p className="mt-4 leading-relaxed text-tinta/85">
              A lagoa tem partes rasas, mas chega a <strong>6 metros</strong> na parte mais funda.
              Para quem não sabe nadar, recomendamos <strong>boia ou colete</strong>. A piscina tem{" "}
              <strong>1,40 m</strong> de profundidade.
            </p>
            <p className="mt-4 leading-relaxed text-tinta/85">
              A cor e o nível da água da lagoa mudam ao longo do ano. É um processo natural.
            </p>
          </div>
          <div className="w-full max-w-xl lg:max-w-none">
            <DiagramaProfundidade />
          </div>
        </div>
      </div>

      <Onda cor="var(--color-areia-escura)" variante={2} />
    </section>
  );
}
