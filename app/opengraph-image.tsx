import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Casa Cybecka · Balneário e gastrobar na Lagoa Azul de Porto Velho";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function fotoDeFundo() {
  const caminho = path.join(process.cwd(), "public", "fotos", "hero.jpg");
  try {
    const dados = fs.readFileSync(caminho);
    return `data:image/jpeg;base64,${dados.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const foto = fotoDeFundo();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0A5C66",
          color: "#F6EFE3",
        }}
      >
        {foto ? (
          <img
            src={foto}
            alt=""
            width={1200}
            height={630}
            style={{ position: "absolute", inset: 0, objectFit: "cover" }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(7,63,70,0.25) 0%, rgba(7,63,70,0.55) 50%, rgba(7,63,70,0.95) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 60,
            right: 70,
            width: 170,
            height: 170,
            borderRadius: 999,
            backgroundColor: "#F4B23E",
            color: "#13302E",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 26 }}>desde</div>
          <div style={{ fontSize: 52, fontWeight: 700 }}>2024</div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 70,
            right: 70,
            bottom: 70,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#FBE3B0",
            }}
          >
            A Lagoa Azul · Porto Velho/RO
          </div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, marginTop: 12 }}>
            Casa Cybecka
          </div>
          <div style={{ fontSize: 36, marginTop: 18, color: "#F6EFE3" }}>
            Balneário e gastrobar · Sábado e domingo, a partir das 9h
          </div>
        </div>
        <svg
          width="1200"
          height="60"
          viewBox="0 0 1200 60"
          style={{ position: "absolute", left: 0, bottom: 0 }}
        >
          <path d="M0 30 C 200 60 400 0 600 25 C 800 50 1000 60 1200 20 V60 H0 Z" fill="#F4B23E" />
        </svg>
      </div>
    ),
    size,
  );
}
