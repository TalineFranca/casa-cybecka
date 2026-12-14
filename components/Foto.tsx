import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

type Tom = "petroleo" | "escuro" | "folha" | "sol";

type FotoProps = {
  arquivo: string;
  alt: string;
  rotulo: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  tom?: Tom;
  marcaDagua?: boolean;
};

const tons: Record<Tom, string> = {
  petroleo: "bg-petroleo-escuro text-areia",
  escuro: "bg-abismo text-areia",
  folha: "bg-folha text-areia",
  sol: "bg-argila text-areia",
};

function fotoExiste(arquivo: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "fotos", arquivo));
  } catch {
    return false;
  }
}

export function Foto({
  arquivo,
  alt,
  rotulo,
  className = "",
  sizes = "100vw",
  preload = false,
  tom = "petroleo",
  marcaDagua = false,
}: FotoProps) {
  const existe = fotoExiste(arquivo);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {existe ? (
        <Image
          src={`/fotos/${arquivo}`}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`textura-folhas absolute inset-0 flex p-4 ${
            marcaDagua ? "items-start justify-center pt-32 sm:pt-36" : "items-center justify-center"
          } ${tons[tom]}`}
          style={{ "--textura-opacidade": 0.1 } as React.CSSProperties}
        >
          {marcaDagua ? (
            <span className="relative mx-auto flex w-full max-w-6xl flex-col gap-2 px-1 opacity-[0.09] sm:px-4 lg:items-end lg:text-right">
              <span className="text-lg font-semibold first-letter:uppercase sm:text-2xl">{rotulo}</span>
              <span className="font-display text-[clamp(4rem,19vw,10rem)] leading-[0.9] font-bold">
                Foto exemplo
              </span>
            </span>
          ) : (
            <span className="relative flex max-w-[15rem] flex-col items-center gap-1 text-center">
              <span className="text-[0.95rem] leading-snug font-semibold">Foto exemplo</span>
              <span className="text-sm leading-snug opacity-80 first-letter:uppercase">{rotulo}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
