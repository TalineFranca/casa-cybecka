import { ImageResponse } from "next/og";
import { COR_LOGO, logoDataUri } from "@/lib/logo-arquivo";

export const alt = "Casa Cybecka · A Lagoa Azul, Porto Velho/RO";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: COR_LOGO,
        }}
      >
        <img src={logoDataUri()} alt="" width={630} height={630} />
      </div>
    ),
    size,
  );
}
