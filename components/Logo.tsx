import Image from "next/image";
import logo from "@/public/logo.jpg";

const LADO = 1080;
const RECORTE = { x: 84, y: 258, largura: 919, altura: 545 };

type LogoProps = {
  id?: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  alt?: string;
};

export function Logo({
  id,
  className = "",
  sizes = "200px",
  preload = false,
  alt = "Casa Cybecka · A Lagoa Azul, Porto Velho/RO",
}: LogoProps) {
  return (
    <span
      id={id}
      className={`relative block overflow-hidden bg-petroleo ${className}`}
      style={{ aspectRatio: `${RECORTE.largura} / ${RECORTE.altura}` }}
    >
      <Image
        src={logo}
        alt={alt}
        sizes={sizes}
        preload={preload}
        className="absolute max-w-none"
        style={{
          width: `${(LADO / RECORTE.largura) * 100}%`,
          height: "auto",
          left: `${(-RECORTE.x / RECORTE.largura) * 100}%`,
          top: `${(-RECORTE.y / RECORTE.altura) * 100}%`,
        }}
      />
    </span>
  );
}
