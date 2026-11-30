// Fails if packages/ui CSS uses a raw colour, a var(--wc-…) that isn't in tokens.css,
// or a :hover rule outside @media (hover: hover).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const tokensCss = readFileSync(join(root, "packages/tokens/dist/tokens.css"), "utf8");
const defined = new Set([...tokensCss.matchAll(/(--wc-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(join(root, "packages/ui/src"));
const errors = [];
const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklch|oklab)\s*\(|\b(?:white|black|red|green|blue|gray|grey|orange|purple|yellow|pink|silver)\b(?![-\w])/g;
// Brand artwork with non-token gradient colours, flagged in REPORT.md
const ALLOW_RAW_IN = new Set(["packages/ui/src/icons/WizPilotLogo.tsx", "packages/ui/src/icons/wizpilot-logo.svg"]);

for (const file of files) {
  const rel = relative(root, file);
  const src = readFileSync(file, "utf8");
  if (file.endsWith(".css")) {
    const code = src.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
    code.split("\n").forEach((line, i) => {
      const noUrl = line.replace(/url\([^)]*\)/g, "");
      for (const d of noUrl.matchAll(/(?:^|[;{\s])([a-z-]+)\s*:\s*([^;{}]+)/g)) {
        if (d[1].startsWith("--") === false && /^(content|font-family|src|animation|transition)$/.test(d[1])) continue;
        for (const m of d[2].matchAll(COLOR_RE)) errors.push(`${rel}:${i + 1} raw colour "${m[0].trim()}" in ${d[1]}`);
      }
      for (const m of line.matchAll(/var\((--wc-[a-z0-9-]+)/g)) {
        if (!defined.has(m[1])) errors.push(`${rel}:${i + 1} unknown token ${m[1]}`);
      }
      for (const m of line.matchAll(/var\((--[a-z0-9-]+)/g)) {
        if (!m[1].startsWith("--wc-") && !m[1].startsWith("--_")) errors.push(`${rel}:${i + 1} non-DS custom property ${m[1]}`);
      }
    });
    // :hover must live inside @media (hover: hover)
    const stack = [];
    let depth = 0;
    const re = /@media[^{]*\{|[^{}]*\{|\}/g;
    let m;
    while ((m = re.exec(code))) {
      const tok = m[0];
      if (tok === "}") { depth--; while (stack.length && stack[stack.length - 1].depth > depth) stack.pop(); continue; }
      depth++;
      if (tok.trim().startsWith("@media")) { stack.push({ depth, hover: /hover\s*:\s*hover/.test(tok) }); continue; }
      if (/:hover/.test(tok) && !stack.some((s) => s.hover)) {
        const line = code.slice(0, m.index).split("\n").length;
        errors.push(`${rel}:${line} :hover outside @media (hover: hover)`);
      }
    }
  } else if (/\.(tsx?|svg)$/.test(file) && !ALLOW_RAW_IN.has(rel)) {
    src.split("\n").forEach((line, i) => {
      for (const m of line.matchAll(/["'`](#[0-9a-fA-F]{3,8})["'`]|(?:rgb|hsl)a?\(/g)) errors.push(`${rel}:${i + 1} raw colour in code "${m[0]}"`);
    });
  }
}

const cssFiles = files.filter((f) => f.endsWith(".css")).length;
if (errors.length) {
  console.error(`check-tokens: ${errors.length} problem(s)\n` + errors.map((e) => "  " + e).join("\n"));
  process.exit(1);
}
console.log(`check-tokens: OK (${cssFiles} CSS files, ${defined.size} tokens defined)`);
