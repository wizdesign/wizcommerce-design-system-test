import { defineConfig } from "tsup";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export default defineConfig({
  entry: { index: "src/index.ts" },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Component CSS is CSS Modules (esbuild local-css: hashed class names).
  loader: { ".css": "local-css" },
  esbuildOptions(o) {
    o.jsx = "automatic";
  },
  async onSuccess() {
    // dist/styles.css = fonts + tokens + text-style classes (global) + component modules
    const read = (p: string) => readFileSync(p, "utf8");
    const tokensDir = require.resolve("@wizcommerce/tokens/tokens.css").replace(/tokens\.css$/, "");
    const modules = existsSync("dist/index.css") ? read("dist/index.css") : "";
    const out = [
      read("src/styles/fonts.css"),
      read(tokensDir + "tokens.css"),
      read(tokensDir + "typography.css"),
      read("src/styles/global.css"),
      modules,
    ].join("\n");
    writeFileSync("dist/styles.css", out);
    for (const f of ["dist/index.css", "dist/index.cjs.css"]) if (existsSync(f)) rmSync(f);
  },
});
