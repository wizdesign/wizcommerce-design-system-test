// tokens.snapshot.json -> dist/tokens.css, dist/typography.css, dist/tokens.ts (+ .js/.d.ts)
// Pure transform: never adds, renames or changes a token.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, "../../design-data/tokens.snapshot.json");
const out = resolve(here, "dist");
const T = JSON.parse(readFileSync(src, "utf8"));
mkdirSync(out, { recursive: true });

const PREFIX = "--wc-";
export const cssVar = (path) => PREFIX + path.replace(/\//g, "-").replace(/[^a-zA-Z0-9-]/g, "-").toLowerCase();

const WEIGHTS = { Light: 300, Book: 350, Regular: 400, Medium: 500, "Semi Bold": 600, Semibold: 600, Bold: 700 };
const FALLBACK = {
  "typography/family/heading": ", Georgia, serif",
  "typography/family/body": ", system-ui, sans-serif",
  "typography/family/ui": ", system-ui, sans-serif",
  "typography/family/mono": ", ui-monospace, monospace",
};

function value(collection, path, raw) {
  if (typeof raw === "string") {
    const alias = raw.match(/^\{(.+)\}(?:@(\d+)%)?$/);
    if (alias) {
      const ref = `var(${cssVar(alias[1])})`;
      return alias[2] ? `color-mix(in srgb, ${ref} ${alias[2]}%, transparent)` : ref;
    }
    if (path.startsWith("typography/weight/")) return String(WEIGHTS[raw] ?? raw);
    if (path.startsWith("typography/family/")) return `"${raw}"${FALLBACK[path] ?? ""}`;
    return raw;
  }
  if (typeof raw === "number") {
    if (path.startsWith("grid/columns")) return String(raw);
    return `${raw}px`;
  }
  throw new Error(`Unknown value for ${path}`);
}

// Mode → selector / media query
const MODE_TARGET = {
  Value: ":root", Light: ":root", "Dark (beta)": '[data-theme="dark"]',
  Desktop: ":root", Tablet: "@media (max-width: 1024px)", Mobile: "@media (max-width: 600px)",
};
const ORDER = [":root", '[data-theme="dark"]', "@media (max-width: 1024px)", "@media (max-width: 600px)"];
const blocks = Object.fromEntries(ORDER.map((k) => [k, []]));
const names = [];
const semanticCheck = { Light: new Set(), "Dark (beta)": new Set() };

for (const [coll, def] of Object.entries(T)) {
  if (!def || !def.modes || !def.vars) continue;
  for (const [path, raw] of Object.entries(def.vars)) {
    names.push(path);
    if (Array.isArray(raw)) {
      def.modes.forEach((mode, i) => {
        const tgt = MODE_TARGET[mode];
        blocks[tgt].push(`  ${cssVar(path)}: ${value(coll, path, raw[i])};`);
        if (coll === "Semantic") semanticCheck[mode].add(path);
      });
    } else {
      blocks[":root"].push(`  ${cssVar(path)}: ${value(coll, path, raw)};`);
      if (coll === "Semantic") { semanticCheck.Light.add(path); semanticCheck["Dark (beta)"].add(path); }
    }
  }
}
for (const [name, v] of Object.entries(T.effectStyles || {})) {
  names.push(name);
  blocks[":root"].push(`  ${cssVar(name)}: ${v};`);
}

let css = `/* @wizcommerce/tokens — generated from design-data/tokens.snapshot.json. Do not edit. */\n`;
css += `:root {\n${blocks[":root"].join("\n")}\n}\n\n`;
css += `[data-theme="dark"] {\n  color-scheme: dark;\n${blocks['[data-theme="dark"]'].join("\n")}\n}\n\n`;
css += `@media (max-width: 1024px) {\n  :root {\n${blocks["@media (max-width: 1024px)"].map((l) => "  " + l).join("\n")}\n  }\n}\n\n`;
css += `@media (max-width: 600px) {\n  :root {\n${blocks["@media (max-width: 600px)"].map((l) => "  " + l).join("\n")}\n  }\n}\n`;
writeFileSync(resolve(out, "tokens.css"), css);

// Sanity: every Semantic var exists for both modes (single-value vars live in :root and inherit into dark)
const sem = Object.keys(T.Semantic.vars);
for (const m of ["Light", "Dark (beta)"]) {
  const missing = sem.filter((p) => !semanticCheck[m].has(p));
  if (missing.length) throw new Error(`Semantic vars missing for ${m}: ${missing.join(", ")}`);
}

// ---- Typography classes (text styles) ----
const fam = { heading: "typography/family/heading", body: "typography/family/body", mono: "typography/family/mono" };
const wt = { Light: "light", Book: "book", Regular: "regular", Medium: "medium", "Semi Bold": "semibold" };
const styles = [];
const add = (name, family, figmaStyle, sizeKey, trackingKey) => {
  const cls = "wc-" + name.toLowerCase().replace(/\//g, "-");
  styles.push({ name, cls });
  return `.${cls} {\n  font-family: var(${cssVar(fam[family])});\n  font-weight: var(${cssVar("typography/weight/" + wt[figmaStyle])});\n  font-size: var(${cssVar("typography/size/" + sizeKey)});\n  line-height: var(${cssVar("typography/leading/" + sizeKey)});\n  letter-spacing: var(${cssVar("typography/tracking/" + (trackingKey ?? sizeKey))});\n}\n`;
};
let typo = `/* @wizcommerce/tokens — text styles. Generated. */\n`;
for (const [name, spec] of Object.entries(T.textStyles)) {
  if (name.startsWith("_")) continue;
  if (name.startsWith("Display/")) { typo += add(name, spec[0], spec[1], spec[2]); continue; }
  if (name.startsWith("Text/")) {
    for (const sz of ["3XL", "2XL", "XL", "LG", "MD", "SM", "XS", "2XS"])
      for (const [w, fw] of [["Regular", "Regular"], ["Medium", "Medium"], ["Semibold", "Semi Bold"]])
        typo += add(`Text/${sz}/${w}`, "body", fw, "text-" + sz.toLowerCase());
    continue;
  }
  if (name.startsWith("Mono/")) {
    const sz = name.split("/")[1];
    for (const w of ["Regular", "Medium"]) typo += add(`Mono/${sz}/${w}`, "mono", w, "text-" + sz.toLowerCase(), "mono");
  }
}
writeFileSync(resolve(out, "typography.css"), typo);

// ---- Typed names ----
const ts = `// Generated. Token paths and their CSS custom property names.
export type TokenName = ${names.map((n) => JSON.stringify(n)).join(" | ")};
export type TextStyleName = ${styles.map((s) => JSON.stringify(s.name)).join(" | ")};
export const textStyleClass: Record<TextStyleName, string> = ${JSON.stringify(Object.fromEntries(styles.map((s) => [s.name, s.cls])), null, 2)};
export const tokenVar = (name: TokenName): string => "var(${PREFIX}" + name.replace(/\\//g, "-").replace(/[^a-zA-Z0-9-]/g, "-").toLowerCase() + ")";
`;
writeFileSync(resolve(out, "tokens.ts"), ts);
writeFileSync(resolve(out, "tokens.js"),
  `export const textStyleClass = ${JSON.stringify(Object.fromEntries(styles.map((s) => [s.name, s.cls])))};\nexport const tokenVar = (name) => "var(${PREFIX}" + name.replace(/\\//g, "-").replace(/[^a-zA-Z0-9-]/g, "-").toLowerCase() + ")";\n`);
writeFileSync(resolve(out, "tokens.d.ts"), ts.replace(/= \{[\s\S]*?\};/, ";").replace(/export const tokenVar = .*$/m, "export declare const tokenVar: (name: TokenName) => string;").replace("export const textStyleClass:", "export declare const textStyleClass:"));
console.log(`tokens: ${names.length} vars, ${styles.length} text styles → dist/`);
