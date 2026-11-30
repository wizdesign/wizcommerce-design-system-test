import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cx } from "../utils/cx";
import s from "./WizSwitch.module.css";

export interface WizSwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Figma: Checked. */
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Figma: Size. Default "md". */
  size?: "sm" | "md";
}

/** Renders <button role="switch" aria-checked>. Name it with aria-label / aria-labelledby. */
export const WizSwitch = forwardRef<HTMLButtonElement, WizSwitchProps>(function WizSwitch(
  { checked, onCheckedChange, size = "md", onClick, type = "button", className, ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} role="switch" aria-checked={checked}
      className={cx(s.root, size === "sm" && s.sm, checked && s.on, className)}
      onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) onCheckedChange?.(!checked); }} {...rest}>
      <span className={s.knob} aria-hidden="true" />
    </button>
  );
});
