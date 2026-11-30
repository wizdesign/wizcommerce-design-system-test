// node scripts/atom-shot.mjs WizAvatar [WizX ...] -> screenshots/atoms/<name>.png (React pane only)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const base = process.env.URL ?? "http://127.0.0.1:5173/";
const out = fileURLToPath(new URL("../screenshots/atoms/", import.meta.url));
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await p.goto(base + "?theme=" + (process.env.THEME ?? "light") + "#/atoms", { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
for (const name of process.argv.slice(2)) {
  const pane = p.locator(`#${name} .pane`).first();
  await pane.screenshot({ path: `${out}${name}.png` });
  console.log(out + name + ".png");
}
await b.close();
