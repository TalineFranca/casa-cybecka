import { ArrowRight, Martini, Sun, UtensilsCrossed } from "lucide-react";
import { Foto } from "./Foto";
import { Onda } from "./Onda";

const momentos = [
  {
    hora: "9h",
    titulo: "Bar aberto",
    texto: "O bar funciona durante todo o day use.",
    Icone: Sun,
  },
  {
    hora: "11h30 às 14h",
    titulo: "Almoço",
    texto: "Pratos caprichados, com peixes da região.",
    Icone: UtensilsCrossed,
  },
  {
    hora: "Depois das 14h",
    titulo: "Petiscos e drinks",
    texto: "Porções para dividir e drinks gelados até o fim do dia.",
    Icone: Martini,
  },
];

const cardapio = [
  {
    arquivo: "prato-peixe.jpg",
    nome: "Peixe frito com baião de dois",
    tipo: "Almoço",
    descricao: "Filé dourado, baião cremoso, vinagrete e farofa da casa.",
    forma: "forma-arco",
    giro: "-rotate-1",
    tom: "petroleo" as const,
  },
  {
    arquivo: "prato-tambaqui.jpg",
    nome: "Costela de tambaqui na brasa",
    tipo: "Almoço",
    descricao: "O peixe símbolo da região, com arroz, pirão e salada.",
    forma: "forma-c",
    giro: "rotate-1",
    tom: "folha" as const,
  },
  {
    arquivo: "prato-porcao.jpg",
    nome: "Porção de isca de peixe",
    tipo: "Petisco",
    descricao: "Iscas crocantes com molho tártaro e limão, para dividir.",
    forma: "forma-b",
    giro: "-rotate-[0.6deg]",
    tom: "escuro" as const,
  },
  {
    arquivo: "drink-1.jpg",
    nome: "Caipirinha de cupuaçu",
    tipo: "Drink",
    descricao: "Fruta amazônica, cachaça e bastante gelo.",
    forma: "forma-d",
    giro: "rotate-[1.4deg]",
    tom: "sol" as const,
  },
  {
    arquivo: "drink-2.jpg",
    nome: "Drink Lagoa Azul",
    tipo: "Drink",
    descricao: "Refrescante, cítrico e da cor da nossa lagoa.",
    forma: "forma-arco",
    giro: "-rotate-1",
    tom: "petroleo" as const,
  },
];

export function Gastrobar() {
  return (
    <section
      id="gastrobar"
      aria-labelledby="titulo-gastrobar"
      className="fundo-claro relative overflow-x-clip bg-areia-escura pt-16 pb-28 sm:pt-24 sm:pb-36"
    >
      <Onda cor="var(--color-areia)" posicao="topo" variante={2} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p data-revelar className="text-xs font-bold tracking-[0.22em] text-argila uppercase">
              02 · Gastrobar
            </p>
            <h2
              id="titulo-gastrobar"
              data-revelar
              className="mt-3 text-[2.25rem] leading-[1.05] font-medium text-petroleo-escuro sm:text-5xl"
            >
              Da cozinha para a <em className="destaque text-argila">beira da lagoa</em>
            </h2>
            <p data-revelar className="mt-5 max-w-xl text-lg leading-relaxed text-tinta/85">
              Almoço com sabor de casa, petiscos para dividir e drinks gelados para acompanhar o sol.
              Você escolhe a mesa, faz o pedido e aproveita.
            </p>
          </div>

          <ol aria-label="Como funciona a cozinha durante o dia" className="relative grid gap-0">
            <span
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[1.35rem] w-0.5 bg-[repeating-linear-gradient(180deg,var(--color-argila)_0_6px,transparent_6px_12px)] opacity-50"
            />
            {momentos.map(({ hora, titulo, texto, Icone }, i) => (
              <li
                key={titulo}
                data-revelar="direita"
                style={{ "--atraso": `${i * 120}ms` } as React.CSSProperties}
                className="relative flex gap-4 py-3"
              >
                <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full bg-sol text-tinta ring-4 ring-areia-escura">
                  <Icone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold tracking-wide text-argila">{hora}</p>
                  <h3 className="font-display text-xl font-semibold text-petroleo-escuro">{titulo}</h3>
                  <p className="text-[0.95rem] text-tinta/80">{texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-12 sm:mt-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-8">
          <h3 className="font-display text-2xl text-petroleo-escuro sm:text-3xl">
            Um gostinho do <em className="destaque">cardápio</em>
          </h3>
          <p className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-tinta/70 lg:hidden">
            Arraste para ver mais
            <ArrowRight className="size-4" aria-hidden="true" />
          </p>
        </div>

        <ul
          tabIndex={0}
          aria-label="Pratos e drinks de exemplo"
          className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pt-3 pb-8 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-5 lg:overflow-visible lg:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {cardapio.map((item, i) => (
            <li
              key={item.arquivo}
              data-revelar
              style={{ "--atraso": `${i * 90}ms` } as React.CSSProperties}
              className="w-[72vw] max-w-[17rem] shrink-0 snap-start sm:w-[15rem] lg:w-auto lg:max-w-none"
            >
              <article className={`h-full rounded-[1.6rem] bg-areia p-3 pb-5 shadow-[0_18px_40px_-22px_rgb(19_48_46/0.55)] transition-transform duration-500 hover:rotate-0 ${item.giro}`}>
                <div className="relative">
                  <Foto
                    arquivo={item.arquivo}
                    alt={`${item.nome} (imagem ilustrativa)`}
                    rotulo={item.nome}
                    tom={item.tom}
                    sizes="(min-width: 1024px) 220px, 72vw"
                    className={`aspect-[4/5] ${item.forma}`}
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-areia px-2.5 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-argila uppercase shadow-sm">
                    Exemplo
                  </span>
                </div>
                <div className="px-1.5 pt-4">
                  <p className="text-[0.7rem] font-bold tracking-[0.18em] text-petroleo-escuro uppercase">
                    {item.tipo}
                  </p>
                  <h4 className="mt-1 font-display text-lg leading-snug font-semibold text-tinta">
                    {item.nome}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-tinta/75">{item.descricao}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="mx-auto max-w-6xl px-5 text-sm text-tinta/70 sm:px-8">
          Cardápio ilustrativo: nomes e fotos são exemplos e não incluem preços.
        </p>
      </div>

      <Onda cor="var(--color-petroleo-escuro)" variante={3} />
    </section>
  );
}
