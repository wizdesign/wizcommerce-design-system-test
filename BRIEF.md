# Brief: build `@wizcommerce/ui` from the WizCommerce Figma atoms + a sample React app

**Owner:** Toshib (designer, owns the WizCommerce Design System)
**Date:** 23 Nov, 2026
**Goal:** prove the Figma atoms can become a real React package that another app installs and uses. This is a smoke test, not production.

---

## 0. How you work on this (read first)

- **You own the whole job.** Toshib will not write, edit or run any code. Run every command yourself: installs, builds, dev servers, screenshots. Fix your own errors. Only stop to ask when something truly needs him (a Figma permission, a paid font file, a password).
- **Work folder:** `~/Downloads/wizcommerce-ui/`. This brief and `design-data/tokens.snapshot.json` are already there. Create everything else inside this folder. Don't touch anything outside it.
- **No MUI and no third-party UI libraries.** No Radix, Chakra, Headless UI, Tailwind UI or shadcn. Build every component ourselves from what exists in Figma. Allowed: React, TypeScript, Vite, tsup, a CSS approach (below), Playwright and axe for checks, Style Dictionary (or a small script) for tokens.
- **Tokens are read-only.** Never invent, rename or change a token. Every colour, radius, spacing, type and shadow value must come from `design-data/tokens.snapshot.json` (or live Figma variables). No raw hex values in component CSS.
- **Figma is the source of truth.** The component API (prop names, variants, defaults) must match the Figma component properties and the React snippet in each component's doc ("04 Properties & code" section). Property names are UX-first; keep them.
- **Interaction rules from the DS:**
  - Hover styles only on devices that have hover: `@media (hover: hover)`. There is no hover on mobile or touch.
  - Focus uses `:focus-visible`: a 2px `palette/border/focus` ring, offset so it sits 4px outside the component, with corner radius one step up.
  - Use semantic tokens only (`palette/*`), never primitives directly in components.
  - Don't use `text/*` tokens as background fills. Fills use `*/main` or `background/*`.
- **Communicate briefly.** At the end, give Toshib: the screenshot, what works, what doesn't, and how to open the app (one command he can paste, or better, leave it running and give him the URL).

---

## 1. Getting design data out of Figma

The **figma-console MCP** (Desktop Bridge plugin) talks to Figma Desktop on this Mac.

- **File:** `WizCommerce Design System (WIP)`, fileKey `mYoU1DbajxHWwC58oSpPsS`.
- **Always pass `fileKey: "mYoU1DbajxHWwC58oSpPsS"`** to `figma_execute`. Toshib often has another file active (for example "Wiz Studio"). If screenshots fail with "node not found", call `figma_navigate` with `https://www.figma.com/design/mYoU1DbajxHWwC58oSpPsS` first.
- **If you don't have the figma-console MCP:** add it. The server is in `~/figma-console-mcp`, and Cursor or VS Code already have it configured, so copy that config into Claude Code's MCP config. The Figma Desktop Bridge plugin must be running in that file. If it still won't connect, tell Toshib in one line: "open the Desktop Bridge plugin in the DS file".
- **Plugin API gotchas** (dynamic-page mode):
  - Use `await figma.getNodeByIdAsync()`, `await page.loadAsync()` and `await instance.getMainComponentAsync()`.
  - Use `await text.setTextStyleIdAsync()` (it's async). Read-only work is all you need here.
  - `componentPropertyDefinitions` only exists on a component set or a non-variant component, not on a variant.
  - **Do not modify the Figma file.** This job only reads.

**What to pull per component** (save to `design-data/components/<Name>.json`):

1. `componentPropertyDefinitions` (variants, booleans, text, instance-swap), with defaults.
2. For the default variant plus each variant that differs, record:
   - Auto-layout: direction, padding, gap, alignment, sizing.
   - Size: width and height.
   - Corner radius, plus the variable it's bound to (`boundVariables`).
   - Fills and strokes, plus the variable names they're bound to.
   - Effects and effect style.
   - Text nodes: text style name and the fill variable.
3. The React code snippet from the component's doc page. It's a TEXT node containing `import`/`export default`, inside the "04 Properties & code" section.
4. A PNG of the component set (`exportAsync`, scale 2), saved to `design-data/components/<Name>.png` for visual comparison.
5. Icons used, exported as SVG from the Icons page (`Iconography`), saved to `packages/ui/src/icons/`.

---

## 2. Atom inventory (Figma page → component set → node id)

| Page | Component(s) | Node id | Variants |
|---|---|---|---|
| Avatar | WizAvatar | `720:27` | 28 |
| Badge | WizBadge | `736:13` | 148 |
| Badge | WizActionChip | `763:3603` | 126 |
| Button | WizButton | `440:99` | 180 |
| Checkbox | WizCheckbox | `694:14` | 64 |
| Day | WizWeekDay | `54435:34741` | 7 |
| Day | WizCalendarDay | `59261:606835` | 11 |
| Divider | WizDivider | `819:7` | 2 |
| Graph Lines (Small) | Graph Lines | `54179:419659` | 12 |
| Image | WizImage | `1103:80` | 162 |
| Input Field | WizInput | `456:253` | 72 |
| Key Value Row | WizKeyValueRow | `60540:178228` | 1 |
| Progress Bar | WizProgressBar / WizStatusIcon / WizUsageMeter | `820:11` / `59795:584232` / `59230:590903` | 8 / 3 / 3 |
| Radio Button | WizRadio | `695:11` | 22 |
| Selector (Filters) | WizCategoryPill / WizFilterDropdown / WizFilterTabItem / WizTreeNode | `697:33` / `53033:126393` / `56119:404910` / `55929:377991` | 24 / 36 / 5 / 36 |
| Size Pill | WizSizePill | `1017:6` | 7 |
| Stepper Dot | WizStepperDot | `53579:577402` | 6 |
| Switch | WizSwitch / WizModeSwitch | `892:9` / `59928:505674` | 20 / 20 |
| Tabs | WizTab | `878:9` | 42 |
| Tooltip | WizTooltip | `58133:2922` | 3 |
| Variant Swatch | WizVariantSwatch | `1016:8` | 36 |

Skip `Scrollbar` (marked "Need Review").

---

## 3. Architecture

```
~/Downloads/wizcommerce-ui/
  BRIEF.md
  design-data/              tokens.snapshot.json, components/*.json + *.png (from Figma)
  packages/
    tokens/                 @wizcommerce/tokens
      build.mjs             tokens.snapshot.json → dist/tokens.css (CSS vars, light + [data-theme="dark"])
                            + dist/tokens.ts (typed names) + dist/typography.css (text-style classes)
    ui/                     @wizcommerce/ui
      src/<Component>/      Component.tsx + Component.module.css + index.ts
      src/icons/            SVG icons as React components (only the ones atoms use)
      src/index.ts          named exports for every atom
      tsup.config.ts        ESM + CJS + .d.ts, CSS bundled to dist/styles.css
  apps/
    playground/             Vite + React + TS sample app — imports ONLY from @wizcommerce/ui
  scripts/
    extract-figma.md        the exact figma_execute snippets you used (so it can be re-run)
    check-tokens.mjs        fails if any CSS in packages/ui uses a raw colour or a non-existent var
  pnpm-workspace.yaml, package.json, tsconfig.base.json
```

- **Package manager:** pnpm via `corepack enable`. Need Node ≥ 20; if it's missing, install it with Homebrew or `nvm` and say so.
- **CSS:** CSS Modules + CSS custom properties.
  - Variable naming: `palette/background/surface` → `--wc-palette-background-surface`, `shape/radius/md` → `--wc-shape-radius-md`, `spacing/component/sm` → `--wc-spacing-component-sm`.
  - Aliases stay aliases: `var(--wc-color-orange-500)`.
  - Breakpoint modes (Typography/Layout: Desktop/Tablet/Mobile) become media queries. Desktop is the base; Tablet ≤ 1024px; Mobile ≤ 600px.
- **Fonts:**
  - General Sans: load from Fontshare.
  - JetBrains Mono: Google Fonts.
  - RecifeText is licensed. Look for local files (`~/Library/Fonts`, `/Library/Fonts`). If they aren't there, fall back to `Georgia, serif` and note it in the report.
- **Components:**
  - Function components with `forwardRef`.
  - Typed props that mirror the Figma properties.
  - Native elements (`button`, `input type="checkbox"`, etc.) with correct ARIA.
  - Spread `...rest` onto the root element.
  - Every atom is named-exported from `@wizcommerce/ui`.
- **The package must work like a real install:** `pnpm --filter @wizcommerce/ui build`, then `npm pack`. The playground must also work when that tarball is installed into a fresh throwaway Vite app (`/tmp/wc-install-test`).

---

## 4. Phases

### Phase A: smoke test (do this first, end to end)

1. Scaffold the workspace, tokens package and ui package.
2. Build tokens → check `tokens.css` contains every Semantic var for both modes.
3. Extract Figma data for **WizButton, WizBadge, WizDivider, WizTab, WizTooltip, WizKeyValueRow**.
4. Build those 6 atoms.
5. Playground screen: "Order summary" card, using only those atoms:
   - WizTab row ("Summary / Items / Notes").
   - WizKeyValueRow × 4 (Subtotal, Shipping, Tax, Total).
   - WizDivider.
   - WizBadge for the order status.
   - WizButton primary ("Place order") + Text button ("Save draft").
   - WizTooltip on an info icon.
   - A light/dark toggle (switching `data-theme`) to prove both modes work.
6. Run the checks (section 5). Send Toshib the screenshot and report. **Then continue to Phase B without waiting.**

### Phase B: the rest of the atoms

Build the remaining atoms from the inventory, in the table's order. Add each one to a playground "Atoms" page that shows every variant in a grid, next to its Figma PNG for comparison. Re-run the checks after each batch of 5.

---

## 5. Done means (acceptance checks)

- [ ] `pnpm install && pnpm build` succeeds with zero TypeScript errors.
- [ ] `node scripts/check-tokens.mjs` passes: no raw colours or px colours in `packages/ui`, and every `var(--wc-…)` used exists in `tokens.css`.
- [ ] Playground runs (`pnpm --filter playground dev`) and imports nothing but `@wizcommerce/ui` (and React).
- [ ] The tarball install test in `/tmp/wc-install-test` renders a WizButton.
- [ ] Playwright screenshots at 1440px and 390px wide (`deviceScaleFactor: 2`), saved to `apps/playground/screenshots/`. Compare each atom against its Figma PNG and list any visible mismatch.
- [ ] axe check on the playground: no serious or critical violations. Keyboard Tab order works and focus rings are visible.
- [ ] Hover styles appear only under `@media (hover: hover)`.
- [ ] `REPORT.md` at the repo root: what's built, screenshots, mismatches vs Figma, open questions. Keep it short.

---

## 6. Things to flag, not fix

- If the Figma component has something the code can't match well (a missing token, inconsistent padding between variants, a text style that doesn't exist), **don't fix Figma and don't invent a token.** List it in `REPORT.md` under "Figma issues".
- Known: WizButton Text variant on dark backgrounds (`background/bold`) is 3.60:1 contrast. Leave it as designed and just note it.
