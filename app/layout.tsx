import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const titulo = "Casa Cybecka · A Lagoa Azul de Porto Velho";
const descricao =
  "Balneário e gastrobar em meio à natureza, em Porto Velho/RO. Lagoa azul, deck, piscina, mata e boa comida. Day use aos sábados e domingos, a partir das 9h.";

function urlDoSite() {
  const dominio =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : (process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL);
  return new URL(dominio ? `https://${dominio}` : "http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: urlDoSite(),
  title: titulo,
  description: descricao,
  applicationName: "Casa Cybecka",
  keywords: [
    "Casa Cybecka",
    "balneário Porto Velho",
    "lagoa azul",
    "day use Porto Velho",
    "gastrobar",
    "Rondônia",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Casa Cybecka",
    title: titulo,
    description: descricao,
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A5C66",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
