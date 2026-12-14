import { IconeWhatsApp } from "./Icones";
import { Onda } from "./Onda";
import { WHATSAPP_LINK } from "@/lib/contato";

const horarios = [
  { dia: "Sábado", horario: "9h às 17h" },
  { dia: "Domingo", horario: "9h às 17h30" },
];

export function PlanejeVisita() {
  return (
    <section
      id="visita"
      aria-labelledby="titulo-visita"
      className="textura-folhas relative overflow-hidden bg-petroleo-escuro pt-12 pb-28 text-areia sm:pt-16 sm:pb-36"
      style={{ "--textura-opacidade": 0.07 } as React.CSSProperties}
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div data-revelar className="max-w-3xl">
          <h2 id="titulo-visita" className="text-[2.15rem] leading-[1.1] font-semibold sm:text-6xl">
            Planeje sua visita
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-areia/90">
            É só chegar, escolher o tipo de entrada e colocar a pulseira.
          </p>
        </div>

        <div
          data-revelar
          role="note"
          className="mt-9 rounded-xl bg-sol px-5 py-5 text-tinta sm:px-7 sm:py-6"
        >
          <div>
            <p className="font-display text-xl leading-tight font-semibold sm:text-2xl">
              Não trabalhamos com reservas antecipadas.
            </p>
            <p className="mt-1 text-base font-medium">
              O pagamento é feito somente no local, na sua chegada.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div>
            <h3 data-revelar className="text-2xl font-semibold sm:text-3xl">
              Valores do day use
            </h3>

            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              <li data-revelar className="flex flex-col text-tinta">
                <div className="ticket-topo rounded-t-[1.5rem] bg-areia px-6 pt-6 pb-5">
                  <p className="text-sm font-bold text-petroleo-escuro">Day use</p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-6xl leading-none font-semibold text-petroleo-escuro">
                      R$&nbsp;20
                    </span>
                    <span className="text-sm font-semibold text-tinta/75">por pessoa</span>
                  </p>
                </div>
                <div className="ticket-base relative flex-1 rounded-b-[1.5rem] bg-areia px-6 pt-5 pb-6">
                  <span aria-hidden="true" className="absolute inset-x-6 top-0 border-t-2 border-dashed border-tinta/20" />
                  <p className="leading-relaxed">
                    Para <strong>consumir no local</strong> ou simplesmente aproveitar o espaço.
                  </p>
                </div>
              </li>

              <li data-revelar className="flex flex-col text-tinta">
                <div className="ticket-topo rounded-t-[1.5rem] bg-sol px-6 pt-6 pb-5">
                  <p className="text-sm font-bold">Day use com alimentação</p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-6xl leading-none font-semibold">R$&nbsp;35</span>
                    <span className="text-sm font-semibold text-tinta/80">por pessoa</span>
                  </p>
                </div>
                <div className="ticket-base relative flex-1 rounded-b-[1.5rem] bg-sol px-6 pt-5 pb-6">
                  <span aria-hidden="true" className="absolute inset-x-6 top-0 border-t-2 border-dashed border-tinta/25" />
                  <p className="leading-relaxed">
                    Para <strong>entrar com alimentos</strong>. Todas as pessoas do mesmo grupo pagam a
                    entrada com alimentação.
                  </p>
                </div>
              </li>
            </ul>

            <div data-revelar className="mt-8">
              <h4 className="font-display text-xl font-semibold">Crianças</h4>
              <dl className="mt-3 divide-y divide-areia/20 border-y border-areia/20">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-areia/90">Até 5 anos</dt>
                  <dd className="text-lg font-bold">Não pagam</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-areia/90">De 6 a 9 anos</dt>
                  <dd className="text-lg font-bold">Pagam metade</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h3 data-revelar className="text-2xl font-semibold sm:text-3xl">
              Horários
            </h3>

            <dl data-revelar className="overflow-hidden rounded-xl bg-areia text-tinta">
              {horarios.map((item, i) => (
                <div
                  key={item.dia}
                  className={`flex items-center justify-between gap-4 px-6 py-5 ${
                    i > 0 ? "border-t border-tinta/10" : ""
                  }`}
                >
                  <dt className="text-lg font-semibold text-petroleo-escuro">{item.dia}</dt>
                  <dd className="text-xl font-bold tabular-nums">{item.horario}</dd>
                </div>
              ))}
            </dl>

            <p data-revelar className="border-l-4 border-sol pl-4 leading-relaxed">
              <strong className="font-bold text-sol-claro">Atenção:</strong> não há estorno da entrada
              depois de colocar a pulseira.
            </p>

            <div data-revelar className="mt-auto pt-2">
              <p className="mb-3 text-areia/85">Ficou com alguma dúvida? Fale com a nossa equipe.</p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-areia px-6 py-4 text-base font-bold text-petroleo-escuro transition-colors hover:bg-white sm:text-lg"
              >
                <IconeWhatsApp className="size-6 text-[#128C4A]" />
                Tirar dúvidas no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <Onda cor="var(--color-areia)" variante={1} />
    </section>
  );
}
