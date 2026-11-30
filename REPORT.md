# @wizcommerce/ui smoke test: report

**Date:** 23 Nov 2026 · **Status:** Phase A and Phase B are done. All 27 atoms are built.

**Open the playground:** it's already running at <http://127.0.0.1:5173> (Order summary), and the Atoms page is at <http://127.0.0.1:5173/#/atoms>.
If it has stopped, start it again with:

```bash
cd ~/Downloads/wizcommerce-ui && ~/.local/bin/pnpm dev
```

(pnpm was installed with corepack into `~/.local/bin`, because there was no Homebrew and no global write access.)

## Screenshots

| | |
|---|---|
| Order summary, 1440px, light | [summary-1440-light.png](apps/playground/screenshots/summary-1440-light.png) |
| Order summary, 1440px, dark | [summary-1440-dark.png](apps/playground/screenshots/summary-1440-dark.png) |
| Order summary, 390px, light / dark | [light](apps/playground/screenshots/summary-390-light.png) · [dark](apps/playground/screenshots/summary-390-dark.png) |
| Atoms page, React next to Figma, 1440px / 390px | [1440](apps/playground/screenshots/atoms-1440-light.png) · [1440 dark](apps/playground/screenshots/atoms-1440-dark.png) · [390](apps/playground/screenshots/atoms-390-light.png) |
| Each atom, React pane only | [screenshots/atoms/](apps/playground/screenshots/atoms/) |
| Keyboard focus ring | [focus-ring.png](apps/playground/screenshots/focus-ring.png) |
| Tarball install test | [install-test.png](apps/playground/screenshots/install-test.png) |

All screenshots are Playwright captures at `deviceScaleFactor: 2`.

## What's built

- **`@wizcommerce/tokens`**: `build.mjs` turns `tokens.snapshot.json` into:
  - `tokens.css`: 278 vars. Light values are on `:root`, dark on `[data-theme="dark"]`, Tablet at ≤1024px and Mobile at ≤600px.
  - `typography.css`: 43 text-style classes such as `.wc-text-sm-medium`.
  - Typed `tokens.ts`.
  - It never adds, renames or changes a token. The build fails if a Semantic var is missing from either theme.
- **`@wizcommerce/ui`**: 27 atoms, each a `forwardRef` component with CSS Modules and native elements plus ARIA. `...rest` goes on the root.
  - Output is ESM + CJS + `.d.ts` + a single `dist/styles.css`.
  - 16 icons were rebuilt from the Figma vectors and are exported too.
  - Order follows the inventory: WizAvatar, WizBadge, WizActionChip, WizButton, WizCheckbox, WizWeekDay, WizCalendarDay, WizDivider, WizGraphLines, WizImage, WizInput, WizKeyValueRow, WizProgressBar, WizStatusIcon, WizUsageMeter, WizRadio, WizCategoryPill, WizFilterDropdown, WizFilterTabItem, WizTreeNode, WizSizePill, WizStepperDot, WizSwitch, WizModeSwitch, WizTab, WizTooltip, WizVariantSwatch.
- **Component APIs follow the "04 Properties & code" snippets.** All 40 snippet usages were checked automatically (`python3 scripts/check-snippets.py`). Every prop they use exists on the component (168/168).
- **`design-data/components/`** has `<Name>.json` for all 27 sets. Each file holds the property definitions, the default variant tree, per-variant diffs (with bound variable names) and the doc snippets. A `<Name>.png` of each set sits next to it.
- **Playground** (Vite) imports only `@wizcommerce/ui` and React. It has two pages:
  - The Order summary card, built from WizTab, WizKeyValueRow ×4, WizDivider, WizBadge, WizButton black + text, WizTooltip on an info icon, and a light/dark toggle.
  - The Atoms page, with every atom's variants next to its Figma PNG.

## Acceptance checks

| Check | Result |
|---|---|
| `pnpm install && pnpm build` | ✅ 0 TypeScript errors (tokens → ui (tsup + `tsc --noEmit`) → playground (`tsc` + vite)) |
| `node scripts/check-tokens.mjs` | ✅ 29 CSS files: no raw colours, every `var(--wc-…)` exists, no `:hover` outside `@media (hover: hover)` (I fed it a bad file to confirm it fails) |
| Playground imports only `@wizcommerce/ui` + React | ✅ |
| Tarball install (`npm pack` → `/tmp/wc-install-test`, fresh Vite app) | ✅ WizButton renders with the `background/bold` fill |
| Screenshots 1440 + 390, DPR 2 | ✅ No horizontal scroll at 390px |
| axe, **light** theme | ✅ Order summary: 0 violations. ⚠️ Atoms page: 1 serious, WizModeSwitch white label on `success/main` = 3.05:1 (a token pair, see Figma issues) |
| axe, **dark** theme | ❌ Contrast fails on Badge, Avatar and UsageMeter. All come from token pairs (see Figma issues). Not changed. |
| Keyboard Tab order + visible focus | ✅ Order summary: page tabs → theme → order tabs (arrow keys inside) → panel → tax info → Save draft → Place order. Every stop shows a ring. |
| Hover only under `@media (hover: hover)` | ✅ Enforced by `check-tokens.mjs`. On an emulated touch phone `(hover: hover)` is false. |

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
- *Dark (beta)*: `*/dark` text on `*/bg` fails, at 1.28–2.47:1. Examples: success, error, warning and secondary in WizBadge (Filled / Indicator) and WizAvatar.
- *Dark (beta)*: `warning/dark` on surface fails at 2.61:1 (WizUsageMeter).
- *Light*: white on `success/main` is 3.05:1 (WizModeSwitch Order, 12px semibold).
- *Known*: WizButton Text on `background/bold` is 3.60:1.

**Focus styles that differ from the DS rule.** These atoms draw focus as a 2px border on the component itself instead of the 4px-offset ring: WizCategoryPill, WizFilterDropdown, WizFilterTabItem, WizTreeNode, WizSizePill, WizSwitch, WizModeSwitch and WizCalendarDay. WizInput uses a 2px `primary/main` border instead. **I followed each component's Figma drawing.** Everything else uses the 4px-outside ring with radius one step up.

**Small things**
- WizTab's count badge has 18px line height inside a 16px box.
- WizBadge's "Info Icon" defaults to **true** in Figma, but the doc snippet treats it as opt-in (`infoIcon`). Code follows the snippet (default false).
- WizCheckbox's "On colour" boolean has no visible effect in any variant, so it isn't implemented.

## Open questions

1. Should the atoms that draw focus as a border switch to the standard 4px-offset ring?
2. Is Dark mode meant for Badge and Avatar yet? The `*/dark` on `*/bg` pairs need new dark values.
3. Should `palette/tonal/pressed` be added, or should Text Pressed use an existing token?
4. The snippets import `PlusIcon` from `@wizcommerce/icons`. For now the icons ship inside `@wizcommerce/ui`. Do you want a separate icons package?
5. WizBadge `infoIcon` default: should it follow Figma (true) or the snippet (opt-in)?

## Useful scripts

- `scripts/check-tokens.mjs`: token, colour and hover lint.
- `scripts/check-snippets.py`: checks snippet props against the component types.
- `scripts/extract-figma.md`: the exact Figma code used, so the extraction can be re-run.
- `apps/playground/scripts/shots.mjs`, `a11y.mjs`, `atom-shot.mjs`: screenshots, axe and keyboard checks. Run them while the dev server is up.
