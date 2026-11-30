# @wizdesign/ui smoke test: report

**Date:** 23 Nov 2026 · **Verified:** 30 Nov 2026 · **Status:** Phase A and Phase B are done. All 27 atoms are built. Light theme only.

**Open the playground:** currently running at <http://127.0.0.1:5173> (Order summary), and the Atoms page is at <http://127.0.0.1:5173/#/atoms>.
If it has stopped, from this repo root run:

```bash
pnpm install && pnpm dev
```

(pnpm 12.23.0 is installed globally via npm. The check/screenshot scripts use `fileURLToPath`, so they work when the repo path contains spaces.)

## Screenshots

| | |
|---|---|
| Order summary, 1440px | [summary-1440.png](apps/playground/screenshots/summary-1440.png) |
| Order summary, 390px | [summary-390.png](apps/playground/screenshots/summary-390.png) |
| Atoms page, React next to Figma, 1440px / 390px | [1440](apps/playground/screenshots/atoms-1440.png) · [390](apps/playground/screenshots/atoms-390.png) |
| Each atom, React pane only | [screenshots/atoms/](apps/playground/screenshots/atoms/) |
| Keyboard focus ring | [focus-ring.png](apps/playground/screenshots/focus-ring.png) |
| Tarball install test | [install-test.png](apps/playground/screenshots/install-test.png) |

All screenshots are Playwright captures at `deviceScaleFactor: 2`.

## What's built

- **`@wizdesign/tokens`**: `build.mjs` turns `tokens.snapshot.json` into:
  - `tokens.css`: 278 variables on `:root`, with Tablet at ≤1024px and Mobile at ≤600px. No theme selector is emitted.
  - `typography.css`: 43 text-style classes such as `.wc-text-sm-medium`.
  - Typed `tokens.ts`.
  - It never adds, renames or changes a token. The build fails if a Semantic var is missing its Light value.
- **`@wizdesign/ui`**: 27 atoms, each a `forwardRef` component with CSS Modules and native elements plus ARIA. `...rest` goes on the root.
  - Output is ESM + CJS + `.d.ts` + a single `dist/styles.css`.
  - 16 icons were rebuilt from the Figma vectors and are exported too.
  - Order follows the inventory: WizAvatar, WizBadge, WizActionChip, WizButton, WizCheckbox, WizWeekDay, WizCalendarDay, WizDivider, WizGraphLines, WizImage, WizInput, WizKeyValueRow, WizProgressBar, WizStatusIcon, WizUsageMeter, WizRadio, WizCategoryPill, WizFilterDropdown, WizFilterTabItem, WizTreeNode, WizSizePill, WizStepperDot, WizSwitch, WizModeSwitch, WizTab, WizTooltip, WizVariantSwatch.
- **Component APIs follow the "04 Properties & code" snippets.** All 41 snippet usages were checked automatically (`python3 scripts/check-snippets.py`). Every prop they use exists on the component (170/170 props, 27 component types).
- **`design-data/components/`** has `<Name>.json` for all 27 sets. Each file holds the property definitions, the default variant tree, per-variant diffs (with bound variable names) and the doc snippets. A `<Name>.png` of each set sits next to it.
- **Playground** (Vite) imports only `@wizdesign/ui` and React. It has two pages:
  - The Order summary card, built from WizTab, WizKeyValueRow ×4, WizDivider, WizBadge, WizButton black + text, and WizTooltip on an info icon.
  - The Atoms page, with each atom and a representative set of variants next to its Figma PNG (not an exhaustive matrix of all Figma variants).

## Acceptance checks

| Check | Result |
|---|---|
| `pnpm install && pnpm build` | ✅ Re-run 30 Nov 2026: 0 TypeScript errors (tokens → ui (tsup + `tsc --noEmit`) → playground (`tsc` + vite)) |
| `node scripts/check-tokens.mjs` | ✅ Re-run 30 Nov 2026: 29 CSS files, 278 tokens defined; no raw colours, unknown `var(--wc-…)` or `:hover` outside `@media (hover: hover)`. |
| `python3 scripts/check-snippets.py` | ✅ Re-run 30 Nov 2026: 41 snippet usages, 170 props matched, 27 component types found. |
| Playground imports only `@wizdesign/ui` + React | ✅ |
| Tarball install (`npm pack` → fresh Vite app) | ✅ Re-run 30 Nov 2026 as `@wizdesign/ui`: tarball installed into a throwaway Vite app, `npm run build` passes, WizButton renders with the `background/bold` fill; screenshot refreshed. |
| Screenshots 1440 + 390, DPR 2 | ✅ Re-captured after the dark-mode removal: 4 page shots and 27 per-atom shots present. |
| axe, light theme | ✅ Order summary: 0 serious/critical. ⚠️ Atoms page: 1 serious, WizModeSwitch white label on `success/main` = 3.05:1 (a token pair, see Figma issues) |
| Keyboard Tab order + visible focus | ✅ Re-run 30 Nov 2026: page tabs → order tabs (arrow keys inside) → panel → tax info → Save draft → Place order. Every stop shows a ring. |
| Hover only under `@media (hover: hover)` | ✅ CSS enforced by `check-tokens.mjs`. ⚠️ `WizFilterDropdown` also uses `onMouseEnter` for option highlight; the checker only inspects CSS. |

## npm publishing

- Packages are named `@wizdesign/ui` and `@wizdesign/tokens`, with MIT licences, consumer READMEs, keywords, and `prepublishOnly` checks.
- Both names are free on the registry. Publishing is not done yet: this machine is not logged in to npm, and the `@wizdesign` scope needs to exist on the publishing account.
- Consumers install only `@wizdesign/ui`; its `styles.css` bundles the tokens.

## Mismatches vs Figma (React vs PNG)

Most atoms match their Figma sheet closely. These are the visible differences or guesses:

1. **Spinners** (WizButton Loading, WizStatusIcon Loading): Figma uses ellipse arcs, and I redrew them as SVG strokes. I estimated the ring thickness (2px) and arc length.
2. **WizPilot mark**: the gradient angle is approximate.
3. **WizButton Text, Pressed**: uses `primary/bg` (same as Hover) because `palette/tonal/pressed` doesn't exist.
4. **WizStatusIcon, Loading track**: uses `primary/bg` for the same reason.
5. **Sizes not in the data, so I estimated them:**
   - WizTab "Segment – icon": 36px wide.
   - WizSwitch sm: 32px wide.
   - WizImage empty-state icon on Row, Category, WizPilot and Main types: 24/32/48/64px. Figma only gives Thumbnail = 16 and Card = 48.
   - WizVariantSwatch Text content: label sizes SM/MD/LG.
   - WizInput default helper-text colour: `text/tertiary`. Only the Error colour is in Figma.
6. **WizSizePill**: in Figma every state's label has a strikethrough. I only strike it through for Unavailable.
7. **WizTreeNode minus icon**: drawn at 8px. The Figma minus is a 12px line that overflows its 8px frame.
8. **WizFilterDropdown option list**: not drawn in Figma. I built it from tokens only (surface, hairline, `elevation/3`).
9. **WizUsageMeter**: below about 720px wide the cap label keeps its full width, so the label row stops lining up exactly with the bar segments.
10. **Fonts**: General Sans comes from Fontshare and JetBrains Mono from Google. RecifeText is installed on this Mac, so it loads through `local()`. Machines without it fall back to Georgia.

## Figma issues (flagged, not fixed)

**Missing or misused tokens**
- `palette/tonal/pressed` is bound in WizButton (Text, Pressed) and WizStatusIcon (Loading track), but it isn't in the token set.
- WizFilterTabItem's selected bar is filled with `palette/text/primary`, a text token used as a fill. Code uses `border/bold`.
- WizSwitch's Off knob is filled with `palette/border/strong`, a border token used as a fill. Kept as designed.
- WizInput's placeholder uses `text/tertiary`, but `palette/text/placeholder` exists.

**Unbound raw values**
- WizCategoryPill and WizFilterDropdown radius: 20.
- WizStatusIcon radius: 8.
- WizKeyValueRow vertical padding: 8.
- WizFilterDropdown sm vertical padding: 6.
- WizFilterTabItem vertical padding: 14.
- WizActionChip Pressed/Disabled shadow is a raw effect (it has the same values as `elevation/2`, but it isn't linked to the style).

**Brand artwork**: the WizPilot mark gradient uses raw hex (#9d8bff → #f899f2 → #f9c597 → #ff9c5e). It's allow-listed in the checker.

**Contrast**
- *Light*: white on `success/main` is 3.05:1 (WizModeSwitch Order, 12px semibold).
- *Known*: WizButton Text on `background/bold` is 3.60:1.

**Focus styles that differ from the DS rule.** These atoms draw focus as a 2px border on the component itself instead of the 4px-offset ring: WizCategoryPill, WizFilterDropdown, WizFilterTabItem, WizTreeNode, WizSizePill, WizSwitch, WizModeSwitch and WizCalendarDay. WizInput uses a 2px `primary/main` border instead. **I followed each component's Figma drawing.** Everything else uses the 4px-outside ring with radius one step up.

**Small things**
- WizTab's count badge has 18px line height inside a 16px box.
- WizBadge's "Info Icon" defaults to **true** in Figma, but the doc snippet treats it as opt-in (`infoIcon`). Code follows the snippet (default false).
- WizCheckbox's "On colour" boolean has no visible effect in any variant, so it isn't implemented.

## Open questions

1. Should the atoms that draw focus as a border switch to the standard 4px-offset ring?
2. Should `palette/tonal/pressed` be added, or should Text Pressed use an existing token?
3. The Figma snippets import `PlusIcon` from `@wizcommerce/icons` (the original Figma name). For now the icons ship inside `@wizdesign/ui`. Do you want a separate `@wizdesign/icons` package?
4. WizBadge `infoIcon` default: should it follow Figma (true) or the snippet (opt-in)?

## Useful scripts

- `scripts/check-tokens.mjs`: token, colour and hover lint. Run from the repo root with `node scripts/check-tokens.mjs` (after a build).
- `scripts/check-snippets.py`: checks snippet props against the generated component types. Run with `python3 scripts/check-snippets.py` (after a build).
- `scripts/extract-figma.md`: the exact Figma code used, so the extraction can be re-run.
- `apps/playground/scripts/shots.mjs`, `a11y.mjs`, `atom-shot.mjs`: screenshots, axe and keyboard checks. Run them while the dev server is up, e.g. `pnpm --filter playground exec node scripts/shots.mjs`.
