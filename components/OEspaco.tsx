import { Sun, Trees, Waves, WavesLadder } from "lucide-react";
import { Foto } from "./Foto";

const destaques = [
  {
    nome: "A lagoa azul",
    Icone: Waves,
    texto: "Água em tons de azul e verde, com partes rasas para relaxar e áreas fundas para quem nada bem.",
  },
  {
    nome: "O deck",
    Icone: Sun,
    texto: "Na beira da água, para tomar sol, ler um livro ou só olhar a paisagem.",
  },
  {
    nome: "A piscina",
    Icone: WavesLadder,
    texto: "Com 1,40 m de profundidade, para quem prefere um mergulho mais tranquilo.",
  },
  {
    nome: "A mata",
    Icone: Trees,
    texto: "Sombra de árvores, redes e o som dos pássaros.",
  },
];

const galeria = [
  {
    arquivo: "lagoa.jpg",
    rotulo: "lagoa vista do deck",
    alt: "A lagoa azul vista a partir do deck",
    classe: "col-span-2 row-span-2",
    tom: "petroleo" as const,
    sizes: "(min-width: 1024px) 560px, 100vw",
  },
  {
    arquivo: "deck.jpg",
    rotulo: "deck à beira da lagoa",
    alt: "Deck à beira da lagoa",
    classe: "row-span-2",
    tom: "folha" as const,
    sizes: "(min-width: 1024px) 280px, 50vw",
  },
  {
    arquivo: "restaurante.jpg",
    rotulo: "restaurante com mesas",
    alt: "Área do restaurante com mesas e cadeiras",
    classe: "",
    tom: "escuro" as const,
    sizes: "(min-width: 1024px) 280px, 50vw",
  },
  {
    arquivo: "mata.jpg",
    rotulo: "mata ao redor",
    alt: "Vegetação nativa ao redor do balneário",
    classe: "",
    tom: "folha" as const,
    sizes: "(min-width: 1024px) 280px, 50vw",
  },
  {
    arquivo: "rede.jpg",
    rotulo: "rede na sombra",
    alt: "Rede armada na sombra das árvores",
    classe: "row-span-2 lg:col-span-2 lg:row-span-1",
    tom: "escuro" as const,
    sizes: "(min-width: 1024px) 560px, 50vw",
  },
  {
    arquivo: "chale.jpg",
    rotulo: "chalé",
    alt: "Chalé cercado pela vegetação",
    classe: "row-span-2 lg:col-span-2 lg:row-span-1",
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
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div data-revelar>
            <h2
              id="titulo-espaco"
              className="text-[2.15rem] leading-[1.1] font-semibold text-petroleo-escuro sm:text-5xl"
            >
              O espaço
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-tinta/85">
              A Casa Cybecka fica em Porto Velho, mas parece longe de tudo. No centro está a lagoa
              azul, cercada pela mata, com deck para pegar sol e piscina para quem prefere um mergulho
              mais calmo.
            </p>
          </div>

          <dl data-revelar className="grid gap-x-8 sm:grid-cols-2">
            {destaques.map((item) => (
              <div key={item.nome} className="border-t border-petroleo-escuro/20 py-5">
                <dt className="flex flex-col gap-3 font-display text-xl font-semibold text-petroleo-escuro">
                  <item.Icone aria-hidden="true" className="size-8 text-petroleo" strokeWidth={1.6} />
                  {item.nome}
                </dt>
                <dd className="mt-1 text-[0.95rem] leading-relaxed text-tinta/80">{item.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul
          aria-label="Galeria de fotos do espaço"
          className="mt-12 grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-2 sm:auto-rows-[12rem] sm:gap-3 lg:mt-16 lg:grid-cols-4 lg:auto-rows-[13rem]"
        >
          {galeria.map((foto) => (
            <li key={foto.arquivo} data-revelar className={`overflow-hidden rounded-xl ${foto.classe}`}>
              <Foto
                arquivo={foto.arquivo}
                alt={foto.alt}
                rotulo={foto.rotulo}
                tom={foto.tom}
                sizes={foto.sizes}
                className="size-full"
              />
            </li>
          ))}
        </ul>

        <aside
          data-revelar
          aria-labelledby="titulo-curiosidade"
          className="mt-10 rounded-xl bg-petroleo-escuro px-6 py-7 text-areia sm:mt-14 sm:px-10 sm:py-9"
        >
          <h3 id="titulo-curiosidade" className="text-2xl leading-tight font-semibold sm:text-3xl">
            Você sabia?
          </h3>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-areia/90">
            A cor e o nível da água da lagoa mudam ao longo do ano. É um processo natural: a cada
            visita, ela pode estar de um jeito diferente.
          </p>
        </aside>
      </div>
    </section>
  );
}
