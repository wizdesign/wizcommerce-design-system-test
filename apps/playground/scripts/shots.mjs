// Playwright screenshots of the playground: 1440 + 390 wide, DPR 2, light + dark, summary + atoms.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
const base = process.env.URL ?? "http://127.0.0.1:5173/";
const out = fileURLToPath(new URL("../screenshots/", import.meta.url));
const browser = await chromium.launch();
const shots = [];
for (const width of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  for (const theme of ["light", "dark"]) {
    for (const [name, hash] of [["summary", "#/"], ["atoms", "#/atoms"]]) {
      if (name === "atoms" && theme === "dark" && width === 390) continue;
      await page.goto(`${base}?theme=${theme}${hash}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      const file = `${out}${name}-${width}-${theme}.png`;
      await page.screenshot({ path: file, fullPage: true });
      shots.push(file);
    }
  }
  await ctx.close();
}
await browser.close();
console.log(shots.join("\n"));
