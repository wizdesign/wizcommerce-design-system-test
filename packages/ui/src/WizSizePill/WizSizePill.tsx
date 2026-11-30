import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizSizePill.module.css";

export interface WizSizePillProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: State=Selected. */
  selected?: boolean;
  /** Figma: State=Unavailable (sold out). Focusable but not selectable. */
  unavailable?: boolean;
  /** Text appended for screen readers when unavailable. Default "sold out". */
  unavailableText?: string;
  onSelect?: () => void;
}

/** Size option. Renders role="radio" — place inside role="radiogroup". */
export const WizSizePill = forwardRef<HTMLButtonElement, WizSizePillProps>(function WizSizePill(
  { label, selected = false, unavailable = false, unavailableText = "sold out", onSelect, onClick, type = "button", role = "radio", className, ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} role={role} aria-checked={role === "radio" ? selected : undefined} aria-disabled={unavailable || undefined}
      className={cx(s.root, selected && s.selected, unavailable && s.unavailable, className)}
      onClick={(e) => { onClick?.(e); if (!unavailable && !e.defaultPrevented) onSelect?.(); }} {...rest}>
      <span className={cx(s.text, "wc-text-sm-regular")}>{label}</span>
      {unavailable && <span className={s.sr}>, {unavailableText}</span>}
    </button>
  );
});
