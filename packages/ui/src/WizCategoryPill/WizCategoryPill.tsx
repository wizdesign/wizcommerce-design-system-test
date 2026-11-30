import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { XIcon } from "../icons/XIcon";
import s from "./WizCategoryPill.module.css";

export interface WizCategoryPillProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Count (+ Show count). Numbers are formatted "(30,269)". */
  count?: number | string;
  /** Figma: Shape. Default "round". */
  shape?: "round" | "square";
  /** Figma: Color (selected style). Default "white". */
  color?: "white" | "black";
  /** Figma: State=Selected. Sets aria-pressed. */
  selected?: boolean;
  /** Figma: Cross Button. Renders a remove button when set. */
  onRemove?: () => void;
  /** Accessible name for the remove button. Default "Remove {label}". */
  removeLabel?: string;
}

export const WizCategoryPill = forwardRef<HTMLButtonElement, WizCategoryPillProps>(function WizCategoryPill(
  { label, count, shape = "round", color = "white", selected = false, onRemove, removeLabel, disabled, type = "button", className, style, ...rest },
  ref,
) {
  const countText = count === undefined ? null : typeof count === "number" ? `(${count.toLocaleString("en-US")})` : count;
  return (
    <span className={cx(s.root, shape === "square" && s.square, color === "black" && s.black, selected && s.selected, disabled && s.disabled, className)} style={style}>
      <button ref={ref} type={type} className={s.main} aria-pressed={selected} disabled={disabled} {...rest}>
        <span className={selected ? "wc-text-xs-medium" : "wc-text-xs-regular"}>{label}</span>
        {countText && <span className={cx(s.count, "wc-text-xs-regular")}>{countText}</span>}
      </button>
      {onRemove && (
        <button type="button" className={s.remove} onClick={onRemove} disabled={disabled}
          aria-label={removeLabel ?? (typeof label === "string" ? `Remove ${label}` : "Remove")}>
          <XIcon />
        </button>
      )}
    </span>
  );
});
