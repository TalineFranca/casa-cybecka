import { gerarIcone } from "@/lib/icone-logo";

export const size = { width: 256, height: 256 };
export const contentType = "image/png";

export default function Icon() {
  return gerarIcone(size.width);
}
