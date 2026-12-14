import fs from "node:fs";
import path from "node:path";

export const COR_LOGO = "#0B919D";

export function logoDataUri() {
  const dados = fs.readFileSync(path.join(process.cwd(), "public", "logo.jpg"));
  return `data:image/jpeg;base64,${dados.toString("base64")}`;
}
