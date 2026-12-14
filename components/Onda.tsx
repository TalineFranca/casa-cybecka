type OndaProps = {
  cor: string;
  posicao?: "topo" | "base";
  variante?: 1 | 2 | 3;
  className?: string;
};

const caminhos = {
  1: "M0 40 C 180 90 360 0 540 30 C 720 60 900 95 1080 55 C 1260 15 1350 30 1440 45 V100 H0 Z",
  2: "M0 60 C 240 10 420 90 720 50 C 1020 10 1200 80 1440 30 V100 H0 Z",
  3: "M0 35 C 160 70 300 70 480 45 C 660 20 780 15 960 45 C 1140 75 1300 60 1440 40 V100 H0 Z",
};

export function Onda({ cor, posicao = "base", variante = 1, className = "" }: OndaProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 leading-[0] ${
        posicao === "base" ? "bottom-[-1px]" : "top-[-1px] rotate-180"
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-16 lg:h-20"
      >
        <path d={caminhos[variante]} fill={cor} />
      </svg>
    </div>
  );
}
