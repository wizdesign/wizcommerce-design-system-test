# @wizdesign/ui

React atoms from the Wiz Design System, extracted from Figma and shipped as typed components with CSS Modules.

## Install

```bash
npm install @wizdesign/ui react react-dom
```

React 18 or newer is required as a peer dependency.

## Use

Import the stylesheet once in your app entry point, then import components by name:

```tsx
import "@wizdesign/ui/styles.css";
import { WizBadge, WizButton, WizInput } from "@wizdesign/ui";

export function Example() {
  return (
    <div>
      <WizBadge color="green">Paid</WizBadge>
      <WizInput label="Company" placeholder="Hollis & Co." />
      <WizButton variant="black" size="md">Place order</WizButton>
    </div>
  );
}
```

The stylesheet includes tokens, typography classes, fonts, and component styles. No separate tokens import is needed.

## Customising

All colours, radii, spacing, type, and shadows come from CSS custom properties named `--wc-*`. Override them on `:root` or any ancestor to restyle the atoms:

```css
:root {
  --wc-palette-primary-main: #6d4aff;
  --wc-shape-radius-md: 12px;
}
```

Do not target generated CSS Module class names; they are hashed at build time.

## Tokens

The same values are available as a separate package if you need them in your own CSS or JavaScript:

```bash
npm install @wizdesign/tokens
```

```css
@import "@wizdesign/tokens/tokens.css";
@import "@wizdesign/tokens/typography.css";
```

## Components

27 atoms: `WizAvatar`, `WizBadge`, `WizActionChip`, `WizButton`, `WizCheckbox`, `WizWeekDay`, `WizCalendarDay`, `WizDivider`, `WizGraphLines`, `WizImage`, `WizInput`, `WizKeyValueRow`, `WizProgressBar`, `WizStatusIcon`, `WizUsageMeter`, `WizRadio`, `WizCategoryPill`, `WizFilterDropdown`, `WizFilterTabItem`, `WizTreeNode`, `WizSizePill`, `WizStepperDot`, `WizSwitch`, `WizModeSwitch`, `WizTab`, `WizTooltip`, `WizVariantSwatch`, plus the exported icons.

## License

MIT
