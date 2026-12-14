export function Selo({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Desde 2024"
      className={`relative flex items-center justify-center rounded-full bg-sol text-tinta shadow-[0_12px_30px_-10px_rgb(0_0_0/0.45)] ${className}`}
    >
      <svg viewBox="0 0 120 120" aria-hidden="true" className="selo-girando absolute inset-0 size-full">
        <defs>
          <path id="selo-circulo" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text className="fill-tinta text-[10.5px] font-bold tracking-[0.22em] uppercase">
          <textPath href="#selo-circulo">Balneário · Gastrobar · Lagoa Azul ·</textPath>
        </text>
      </svg>
      <span aria-hidden="true" className="relative flex flex-col items-center leading-none">
        <span className="font-display text-[0.7rem] italic">desde</span>
        <span className="font-display text-xl font-semibold">2024</span>
      </span>
    </div>
  );
}
