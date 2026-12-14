import { ImageResponse } from "next/og";
import { COR_LOGO, logoDataUri } from "./logo-arquivo";

const LADO_LOGO = 1080;
const RECORTE_ICONE = { x: 166, y: 220, lado: 270 };

export function gerarIcone(tamanho: number) {
  const escala = tamanho / RECORTE_ICONE.lado;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: COR_LOGO,
        }}
      >
        <img
          src={logoDataUri()}
          alt=""
          width={LADO_LOGO * escala}
          height={LADO_LOGO * escala}
          style={{
            position: "absolute",
            left: -RECORTE_ICONE.x * escala,
            top: -RECORTE_ICONE.y * escala,
          }}
        />
      </div>
    ),
    { width: tamanho, height: tamanho },
  );
}
