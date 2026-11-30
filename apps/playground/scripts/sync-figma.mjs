// Copies the Figma reference PNGs into public/figma for the Atoms page.
import { cpSync, mkdirSync, readdirSync } from "node:fs";
const src = new URL("../../../design-data/components/", import.meta.url);
const dst = new URL("../public/figma/", import.meta.url);
mkdirSync(dst, { recursive: true });
for (const f of readdirSync(src)) if (f.endsWith(".png")) cpSync(new URL(f, src), new URL(f, dst));
