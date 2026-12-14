import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Camera } from "lucide-react";

type Tom = "petroleo" | "escuro" | "folha" | "sol";

type FotoProps = {
  arquivo: string;
  alt: string;
  rotulo: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  tom?: Tom;
  rotuloNoTopo?: boolean;
};

const tons: Record<Tom, string> = {
  petroleo: "bg-petroleo text-areia",
  escuro: "bg-petroleo-escuro text-areia",
  folha: "bg-folha text-areia",
  sol: "bg-sol text-tinta",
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
  rotuloNoTopo = false,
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
            rotuloNoTopo
              ? "items-start justify-start px-5 pt-24 sm:px-8 sm:pt-28 lg:justify-center"
              : "items-center justify-center"
          } ${tons[tom]}`}
          style={{ "--textura-opacidade": 0.14 } as React.CSSProperties}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 400 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-1/3 w-full opacity-25"
          >
            <path
              d="M0 60 Q50 30 100 60 T200 60 T300 60 T400 60 V120 H0 Z"
              fill="currentColor"
            />
            <path
              d="M0 85 Q50 60 100 85 T200 85 T300 85 T400 85 V120 H0 Z"
              fill="currentColor"
            />
          </svg>
          <span
            className={`relative flex flex-col gap-2 ${
              rotuloNoTopo
                ? "max-w-[11rem] items-start text-left lg:max-w-[15rem] lg:items-center lg:text-center"
                : "max-w-[15rem] items-center text-center"
            }`}
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-current/40">
              <Camera aria-hidden="true" className="size-5" strokeWidth={1.6} />
            </span>
            <span className="font-display text-[0.95rem] leading-snug italic">
              Foto: {rotulo}
            </span>
            <span className="text-[0.65rem] font-semibold tracking-[0.18em] uppercase opacity-80">
              {arquivo}
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
