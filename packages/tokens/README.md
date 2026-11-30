# @wizdesign/tokens

Design tokens for the Wiz Design System, generated from the Figma token snapshot.

```bash
npm install @wizdesign/tokens
```

```css
@import "@wizdesign/tokens/tokens.css";
@import "@wizdesign/tokens/typography.css";
```

```ts
import { tokenVar, textStyleClass } from "@wizdesign/tokens";

tokenVar("palette/primary/main"); // "var(--wc-palette-primary-main)"
textStyleClass["Text/MD/Medium"]; // "wc-text-md-medium"
```

Tokens are emitted on `:root`, with Tablet at `max-width: 1024px` and Mobile at `max-width: 600px`.

## License

MIT
