import { Droplets } from "lucide-react";
import { Foto } from "./Foto";

const destaques = [
  {
    nome: "A lagoa azul",
    texto: "Água em tons de azul e verde, com partes rasas para relaxar e áreas fundas para quem nada bem.",
  },
  {
    nome: "O deck",
    texto: "Um lugar à beira da água para tomar sol, ler um livro ou só ficar olhando a paisagem.",
  },
  {
    nome: "A piscina",
    texto: "Com 1,40 m de profundidade, é a pedida para quem prefere um mergulho mais tranquilo.",
  },
  {
    nome: "A mata",
    texto: "Sombra de árvores, redes e o som dos pássaros. O tipo de silêncio que faz bem.",
  },
];

const galeria = [
  {
    arquivo: "lagoa.jpg",
    rotulo: "lagoa vista do deck",
    alt: "A lagoa azul vista a partir do deck",
    classe: "col-span-2 row-span-2 forma-c",
    tom: "petroleo" as const,
    sizes: "(min-width: 1024px) 560px, 100vw",
  },
  {
    arquivo: "deck.jpg",
    rotulo: "deck à beira da lagoa",
    alt: "Deck à beira da lagoa",
    classe: "row-span-2 forma-arco",
    tom: "folha" as const,
    sizes: "(min-width: 1024px) 280px, 50vw",
  },
  {
    arquivo: "restaurante.jpg",
    rotulo: "restaurante com mesas",
    alt: "Área do restaurante com mesas e cadeiras",
    classe: "forma-d",
    tom: "escuro" as const,
    sizes: "(min-width: 1024px) 280px, 50vw",
  },
  {
    arquivo: "mata.jpg",
    rotulo: "mata ao redor",
    alt: "Vegetação nativa ao redor do balneário",
    classe: "rounded-[1.75rem] rounded-tl-[4rem]",
    tom: "folha" as const,
    sizes: "(min-width: 1024px) 280px, 50vw",
  },
  {
    arquivo: "rede.jpg",
    rotulo: "rede na sombra",
    alt: "Rede armada na sombra das árvores",
    classe: "row-span-2 lg:col-span-2 lg:row-span-1 rounded-[2rem] rounded-br-[5rem]",
    tom: "escuro" as const,
    sizes: "(min-width: 1024px) 560px, 50vw",
  },
  {
    arquivo: "chale.jpg",
    rotulo: "chalé",
    alt: "Chalé cercado pela vegetação",
    classe: "row-span-2 lg:col-span-2 lg:row-span-1 forma-c",
    tom: "petroleo" as const,
    sizes: "(min-width: 1024px) 560px, 50vw",
  },
];

export function OEspaco() {
  return (
    <section
      id="espaco"
      aria-labelledby="titulo-espaco"
      className="fundo-claro textura-folhas relative overflow-hidden bg-areia pt-14 pb-28 text-folha sm:pt-20 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-5 text-tinta sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <p data-revelar className="text-xs font-bold tracking-[0.22em] text-petroleo-escuro uppercase">
              01 · O espaço
            </p>
            <h2
              id="titulo-espaco"
              data-revelar
              className="mt-3 text-[2.25rem] leading-[1.05] font-medium text-petroleo-escuro sm:text-5xl"
            >
              Água azul, sombra de <em className="destaque text-folha">mata</em> e tempo de sobra
            </h2>
            <p data-revelar className="mt-5 text-lg leading-relaxed text-tinta/85">
              A Casa Cybecka fica em Porto Velho, mas parece longe de tudo. O centro de tudo é a lagoa
              azul, cercada por vegetação, com um deck para aproveitar o sol e uma piscina
              para quem prefere um mergulho mais calmo.
            </p>
          </div>

          <ol className="grid gap-x-8 sm:grid-cols-2">
            {destaques.map((item, i) => (
              <li
                key={item.nome}
                data-revelar
                style={{ "--atraso": `${i * 90}ms` } as React.CSSProperties}
                className="flex gap-4 border-t border-petroleo-escuro/20 py-5"
              >
                <span className="font-display text-2xl text-petroleo italic" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-petroleo-escuro">{item.nome}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-tinta/80">{item.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ul
          aria-label="Galeria de fotos do espaço"
          className="mt-12 grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:mt-16 lg:grid-cols-4 lg:auto-rows-[13rem]"
        >
          {galeria.map((foto, i) => (
            <li
              key={foto.arquivo}
              data-revelar="zoom"
              style={{ "--atraso": `${(i % 3) * 100}ms` } as React.CSSProperties}
              className={`overflow-hidden ${foto.classe}`}
            >
              <Foto
                arquivo={foto.arquivo}
                alt={foto.alt}
                rotulo={foto.rotulo}
                tom={foto.tom}
                sizes={foto.sizes}
                className="size-full transition-transform duration-700 hover:scale-[1.03]"
              />
            </li>
          ))}
        </ul>

        <aside
          data-revelar
          aria-labelledby="titulo-curiosidade"
          className="relative mt-10 overflow-hidden rounded-[2rem] rounded-tr-[5rem] bg-petroleo-escuro p-6 text-areia sm:mt-14 sm:p-10"
        >
          <div className="relative z-10 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
            <span className="flex size-14 items-center justify-center rounded-full bg-sol text-tinta">
              <Droplets className="size-7" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-sol-claro uppercase">Você sabia?</p>
              <h3 id="titulo-curiosidade" className="mt-2 text-2xl leading-tight sm:text-3xl">
                A lagoa muda de <em className="destaque text-sol">humor</em> ao longo do ano
              </h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-areia/90">
                A cor e o nível da água da lagoa mudam ao longo do ano. É um processo natural: a cada
                visita, ela pode receber você com um tom diferente de azul.
              </p>
            </div>
          </div>
          <div aria-hidden="true" className="agua-variando mt-7 h-4 rounded-full opacity-90 sm:h-5" />
        </aside>
      </div>
    </section>
  );
}
