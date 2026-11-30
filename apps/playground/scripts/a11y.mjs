// axe (serious/critical = fail) on both pages and themes + keyboard Tab-order / focus-ring check.
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { fileURLToPath } from "node:url";
const base = process.env.URL ?? "http://127.0.0.1:5173/";
const out = fileURLToPath(new URL("../screenshots/", import.meta.url));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
let failed = false;
for (const theme of ["light", "dark"]) {
  for (const hash of ["#/", "#/atoms"]) {
    await page.goto(`${base}?theme=${theme}${hash}`, { waitUntil: "networkidle" });
    const r = await new AxeBuilder({ page }).analyze();
    const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    const minor = r.violations.filter((v) => !bad.includes(v));
    console.log(`axe ${theme} ${hash}: ${bad.length} serious/critical, ${minor.length} minor`);
    for (const v of bad) {
      failed = true;
      console.log(`  ✗ [${v.impact}] ${v.id}: ${v.help}`);
      for (const n of v.nodes.slice(0, 6)) console.log(`      ${n.target.join(" ")}  ${(n.any[0]?.message ?? "").slice(0, 140)}`);
    }
    for (const v of minor) console.log(`  · [${v.impact}] ${v.id} (${v.nodes.length})`);
  }
}
// Keyboard: Tab through the Order summary, record order + visible focus ring
await page.goto(`${base}?theme=light#/`, { waitUntil: "networkidle" });
const order = [];
for (let i = 0; i < 12; i++) {
  await page.keyboard.press("Tab");
  const info = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const after = getComputedStyle(el, "::after");
    const ring = after.content !== "none" && after.borderTopStyle === "solid" && parseFloat(after.borderTopWidth) >= 2;
    const outline = getComputedStyle(el).outlineStyle !== "none";
    return { name: (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 30), role: el.getAttribute("role") || el.tagName.toLowerCase(), ring: ring || outline };
  });
  if (!info) break;
  order.push(info);
  if (i === 4) await page.screenshot({ path: `${out}focus-ring.png`, clip: { x: 300, y: 0, width: 840, height: 460 } });
}
console.log("Tab order:");
for (const o of order) {
  console.log(`  ${o.ring ? "✓" : "✗ no ring"}  ${o.role}: ${o.name}`);
  if (!o.ring && o.role !== "tabpanel") failed = true;
}
await browser.close();
process.exit(failed ? 1 : 0);
