import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { ViewSimilarIcon } from "../icons/ViewSimilarIcon";
import { NoteAddIcon } from "../icons/NoteAddIcon";
import { PlusIcon } from "../icons/PlusIcon";
import { ChevronDownIcon } from "../icons/ChevronDownIcon";
import s from "./WizActionChip.module.css";

export type WizActionChipAction = "view-similar" | "add-note" | "variants";

export interface WizActionChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma: Action. Picks the default icon and label. Default "view-similar". */
  action?: WizActionChipAction;
  /** Figma: Size. Default "sm". */
  size?: "sm" | "md";
  /** Figma: State=Selected. Sets aria-pressed. */
  selected?: boolean;
  /** Figma: View similar / Add note / Variants label. */
  label?: ReactNode;
  /** Figma: Leading Icon. Default true. */
  leadingIcon?: boolean;
  /** Figma: Trailing Icon (chevron). Default false. */
  trailingIcon?: boolean;
  /** Figma: Icon Only. Needs aria-label. */
  iconOnly?: boolean;
}

const ICON: Record<WizActionChipAction, ReactNode> = {
  "view-similar": <ViewSimilarIcon />,
  "add-note": <NoteAddIcon />,
  variants: <PlusIcon />,
};
const LABEL: Record<WizActionChipAction, string> = {
  "view-similar": "View similar",
  "add-note": "Add note",
  variants: "3 variants",
};

export const WizActionChip = forwardRef<HTMLButtonElement, WizActionChipProps>(function WizActionChip(
  { action = "view-similar", size = "sm", selected, label, leadingIcon = true, trailingIcon = false, iconOnly = false,
    type = "button", className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected === undefined ? undefined : selected}
      className={cx(s.root, size === "md" && s.md, iconOnly && s.iconOnly, selected && s.selected, className)}
      {...rest}
    >
      {(leadingIcon || iconOnly) && <span className={s.icon} aria-hidden="true">{ICON[action]}</span>}
      {!iconOnly && <span className={size === "md" ? "wc-text-sm-medium" : "wc-text-xs-medium"}>{label ?? LABEL[action]}</span>}
      {trailingIcon && !iconOnly && <span className={s.icon} aria-hidden="true"><ChevronDownIcon /></span>}
    </button>
  );
});
