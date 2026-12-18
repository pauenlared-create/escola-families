// Next 16 genera les dades de precàrrega d'una exportació estàtica en carpetes
// (out/mestres/__next.mestres/__PAGE__.txt), però el navegador les demana amb punts
// (out/mestres/__next.mestres.__PAGE__.txt). Sense aquesta còpia, cada clic en un
// <Link> dona un 404 i la pàgina es torna a carregar sencera.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of readdirSync(path)) {
        const source = join(path, file);
        const target = `${path}.${file}`;
        if (statSync(source).isFile() && !existsSync(target)) {
          copyFileSync(source, target);
          copied++;
        }
      }
    }
    walk(path);
  }
}

if (existsSync(root)) {
  walk(root);
  console.log(`fix-export-prefetch: ${copied} fitxers copiats`);
}
