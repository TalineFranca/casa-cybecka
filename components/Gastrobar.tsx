import {
  DesenhoCopoBaixo,
  DesenhoPorcao,
  DesenhoPratoPeixe,
} from "./Desenhos";
import { Foto } from "./Foto";
import { Onda } from "./Onda";

const momentos = [
  {
    hora: "A partir das 9h",
    titulo: "Bar",
    texto: "O bar funciona durante todo o day use.",
    Desenho: DesenhoCopoBaixo,
  },
  {
    hora: "11h30 às 14h",
    titulo: "Almoço",
    texto: "Pratos feitos na hora, com peixes da região.",
    Desenho: DesenhoPratoPeixe,
  },
  {
    hora: "Depois das 14h",
    titulo: "Petiscos e drinks",
    texto: "Porções para dividir e drinks gelados até o fim do dia.",
    Desenho: DesenhoPorcao,
  },
];

const descricao = "Descrição do produto ficará aqui.";

const cardapio = [
  { arquivo: "prato-peixe.jpg", nome: "Peixe assado", tipo: "Almoço", tom: "petroleo" as const },
  { arquivo: "prato-tambaqui.jpg", nome: "Tambaqui na brasa", tipo: "Almoço", tom: "folha" as const },
  { arquivo: "prato-porcao.jpg", nome: "Isca de peixe", tipo: "Petisco", tom: "escuro" as const },
  { arquivo: "drink-1.jpg", nome: "Caipirinha", tipo: "Drink", tom: "sol" as const },
  { arquivo: "drink-2.jpg", nome: "Drink da casa", tipo: "Drink", tom: "petroleo" as const },
];

export function Gastrobar() {
  return (
    <section
      id="gastrobar"
      aria-labelledby="titulo-gastrobar"
      className="fundo-claro relative overflow-x-clip bg-white pt-16 pb-28 sm:pt-24 sm:pb-36"
    >
      <Onda cor="var(--color-areia)" posicao="topo" variante={2} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-revelar className="max-w-2xl">
          <h2
            id="titulo-gastrobar"
            className="text-[2.15rem] leading-[1.1] font-semibold text-petroleo-escuro sm:text-5xl"
          >
            Gastrobar
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-tinta/85">
            Almoço, petiscos para dividir e drinks gelados. Você escolhe a mesa, faz o pedido e
            aproveita.
          </p>
        </div>

        <div data-revelar className="mt-10 grid gap-x-8 sm:grid-cols-3">
          {momentos.map((item) => (
            <div key={item.titulo} className="border-t-2 border-petroleo-escuro/25 py-5">
              <item.Desenho className="mb-3 h-14 w-14 text-petroleo-escuro" />
              <p className="text-sm font-bold text-argila">{item.hora}</p>
              <h3 className="mt-1 text-2xl font-semibold text-petroleo-escuro">{item.titulo}</h3>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-tinta/80">{item.texto}</p>
            </div>
          ))}
        </div>

        <p
          data-revelar
          className="mt-4 max-w-3xl border-l-4 border-sol pl-4 text-[0.95rem] leading-relaxed text-tinta/80"
        >
          Os pedidos são feitos só com mesa disponível, porque há rotatividade. Por isso, não deixe
          pertences nas mesas sem estar consumindo.
        </p>
      </div>

      <div className="mt-12 sm:mt-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <h3 className="text-2xl font-semibold text-petroleo-escuro sm:text-3xl">Um pouco do cardápio</h3>
          <p className="text-sm text-tinta/70 lg:hidden">Arraste para o lado para ver mais.</p>
        </div>

        <ul
          tabIndex={0}
          aria-label="Pratos e drinks de exemplo"
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {cardapio.map((item) => (
            <li
              key={item.arquivo}
              data-revelar
              className="w-[70vw] max-w-[16rem] shrink-0 snap-start sm:w-[14rem] lg:w-auto lg:max-w-none"
            >
              <article>
                <Foto
                  arquivo={item.arquivo}
                  alt={`${item.nome} (imagem ilustrativa)`}
                  rotulo={item.nome}
                  tom={item.tom}
                  sizes="(min-width: 1024px) 220px, 70vw"
                  className="aspect-[4/5] rounded-xl"
                />
                <p className="mt-3 text-xs font-semibold text-argila">{item.tipo}</p>
                <h4 className="mt-1 font-display text-lg leading-snug font-semibold text-tinta">
                  {item.nome}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-tinta/75">{descricao}</p>
              </article>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-4 max-w-6xl px-5 text-sm text-tinta/70 sm:px-8">
          Cardápio ilustrativo: nomes e fotos são exemplos e não incluem preços.
        </p>
      </div>

      <Onda cor="var(--color-petroleo-escuro)" variante={3} />
    </section>
  );
}
