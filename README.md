# Wiz Design System

Figma-derived React design system with two publishable packages:

- [`@wizdesign/ui`](packages/ui/README.md) — 27 typed React atoms, CSS Modules, and icons.
- [`@wizdesign/tokens`](packages/tokens/README.md) — generated CSS variables and typography classes.

The Vite playground in `apps/playground` demos the Order summary screen and all atoms.

## Development

```bash
pnpm install
pnpm build
pnpm check
pnpm dev
```

The playground runs at http://127.0.0.1:5173 after `pnpm dev`.

## Storybook

Hosted docs: https://wizdesign.github.io/wizcommerce-design-system-test/

To run Storybook locally:

```bash
cd apps/playground
pnpm storybook
```

It opens at http://127.0.0.1:6006.

See [BRIEF.md](BRIEF.md) for the original build brief and [REPORT.md](REPORT.md) for verification results, Figma mismatches, and open questions.

## License

MIT — see [LICENSE](LICENSE).
