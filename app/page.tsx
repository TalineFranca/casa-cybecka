import { Cabecalho } from "@/components/Cabecalho";
import { Hero } from "@/components/Hero";
import { OEspaco } from "@/components/OEspaco";
import { Gastrobar } from "@/components/Gastrobar";
import { PlanejeVisita } from "@/components/PlanejeVisita";
import { AntesDeVir } from "@/components/AntesDeVir";
import { ComoChegar } from "@/components/ComoChegar";
import { Rodape } from "@/components/Rodape";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { Revelador } from "@/components/Revelador";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only rounded-full bg-sol px-5 py-3 font-bold text-tinta focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" className="overflow-x-clip">
        <Hero />
        <OEspaco />
        <Gastrobar />
        <PlanejeVisita />
        <AntesDeVir />
        <ComoChegar />
      </main>
      <Rodape />
      <BotaoWhatsApp />
      <Revelador />
    </>
  );
}
