import { Baby, CalendarDays, CircleExclamationPoint, Ticket, Wallet } from "lucide-react";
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-sol/25 blur-3xl sm:size-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -left-32 size-80 rounded-full bg-petroleo/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p data-revelar className="text-xs font-bold tracking-[0.22em] text-sol-claro uppercase">
            03 · Planeje sua visita
          </p>
          <h2
            id="titulo-visita"
            data-revelar
            className="mt-3 text-[2.4rem] leading-[1.03] font-medium sm:text-6xl"
          >
            Tudo o que você precisa para <em className="destaque text-sol">aproveitar o dia</em>
          </h2>
          <p data-revelar className="mt-5 text-lg leading-relaxed text-areia/90">
            Basta chegar, escolher o seu tipo de entrada e colocar a pulseira. O resto é água,
            sombra e boa comida.
          </p>
        </div>

        <div
          data-revelar
          role="note"
          className="mt-9 flex gap-4 rounded-[1.75rem] rounded-tl-md bg-sol p-5 text-tinta shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] sm:items-center sm:p-7"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tinta text-sol">
            <CircleExclamationPoint className="size-6" aria-hidden="true" />
          </span>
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
            <h3 data-revelar className="flex items-center gap-3 text-2xl sm:text-3xl">
              <Ticket className="size-6 text-sol" aria-hidden="true" />
              Valores do day use
            </h3>

            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              <li data-revelar className="flex flex-col text-tinta">
                <div className="ticket-topo rounded-t-[1.5rem] bg-areia px-6 pt-6 pb-5">
                  <p className="text-xs font-bold tracking-[0.18em] text-petroleo-escuro uppercase">
                    Day use
                  </p>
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

              <li
                data-revelar
                style={{ "--atraso": "120ms" } as React.CSSProperties}
                className="flex flex-col text-tinta"
              >
                <div className="ticket-topo rounded-t-[1.5rem] bg-sol px-6 pt-6 pb-5">
                  <p className="text-xs font-bold tracking-[0.18em] text-tinta/80 uppercase">
                    Day use com alimentação
                  </p>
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

            <div
              data-revelar
              className="mt-5 rounded-[1.5rem] border border-areia/20 bg-abismo/45 p-5 sm:p-6"
            >
              <p className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-sol-claro uppercase">
                <Baby className="size-5" aria-hidden="true" />
                Crianças
              </p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-areia/10 px-4 py-3">
                  <dt className="text-sm text-areia/85">Até 5 anos</dt>
                  <dd className="font-display text-2xl font-semibold">Não pagam</dd>
                </div>
                <div className="rounded-2xl bg-areia/10 px-4 py-3">
                  <dt className="text-sm text-areia/85">De 6 a 9 anos</dt>
                  <dd className="font-display text-2xl font-semibold">Pagam metade</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h3 data-revelar className="flex items-center gap-3 text-2xl sm:text-3xl">
              <CalendarDays className="size-6 text-sol" aria-hidden="true" />
              Horários
            </h3>

            <dl data-revelar className="overflow-hidden rounded-[1.75rem] rounded-br-[4rem] bg-areia text-tinta">
              {horarios.map((item, i) => (
                <div
                  key={item.dia}
                  className={`flex items-center justify-between gap-4 px-6 py-5 ${
                    i > 0 ? "border-t border-tinta/10" : ""
                  }`}
                >
                  <dt className="font-display text-2xl italic text-petroleo-escuro">{item.dia}</dt>
                  <dd className="text-xl font-bold tabular-nums">{item.horario}</dd>
                </div>
              ))}
            </dl>

            <div data-revelar className="flex gap-4 rounded-[1.5rem] border-2 border-dashed border-sol/60 p-5">
              <Wallet className="mt-0.5 size-6 shrink-0 text-sol" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-bold text-sol-claro">Atenção:</strong> não há estorno da entrada
                depois de colocar a pulseira.
              </p>
            </div>

            <div data-revelar className="mt-auto pt-2">
              <p className="mb-3 text-areia/85">Ficou com alguma dúvida? Fale com a nossa equipe.</p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-areia px-6 py-4 text-base font-bold text-petroleo-escuro shadow-[0_14px_34px_-14px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-0.5 sm:text-lg"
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
