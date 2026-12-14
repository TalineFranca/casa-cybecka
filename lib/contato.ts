export const WHATSAPP_NUMERO = "5569993502774";
export const WHATSAPP_EXIBICAO = "(69) 99350-2774";
export const WHATSAPP_MENSAGEM =
  "Olá! Vi o site e gostaria de tirar uma dúvida sobre o day use.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;

export const INSTAGRAM_USUARIO = "@casacybecka";
export const INSTAGRAM_LINK = "https://instagram.com/casacybecka";

export const ENDERECO = "Travessa Vitória, 162 – Ronaldo Aragão, Porto Velho/RO";
export const ENDERECO_BUSCA = "Travessa Vitória, 162, Ronaldo Aragão, Porto Velho, RO";
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO_BUSCA)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ENDERECO_BUSCA)}&output=embed`;

export const LINKS_NAVEGACAO = [
  { href: "#espaco", rotulo: "O espaço" },
  { href: "#gastrobar", rotulo: "Gastrobar" },
  { href: "#visita", rotulo: "Planeje sua visita" },
  { href: "#antes-de-vir", rotulo: "Antes de vir" },
  { href: "#como-chegar", rotulo: "Como chegar" },
] as const;
