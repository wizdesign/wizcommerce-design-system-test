import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { CartIcon } from "../icons/CartIcon";
import { ActionsIcon } from "../icons/ActionsIcon";
import s from "./WizModeSwitch.module.css";

export interface WizModeSwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Figma: Mode. false = Order, true = Select. */
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** Figma: Style. Default "filled". */
  variant?: "filled" | "light";
  /** Figma: Order label. */
  orderLabel?: ReactNode;
  /** Figma: Select label. */
  selectLabel?: ReactNode;
}

/** Order / Select mode toggle. Renders role="switch"; aria-checked = Select mode on. */
export const WizModeSwitch = forwardRef<HTMLButtonElement, WizModeSwitchProps>(function WizModeSwitch(
  { checked, onChange, variant = "filled", orderLabel = "Order Mode", selectLabel = "Select Mode", onClick, type = "button", className, ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} role="switch" aria-checked={checked}
      className={cx(s.root, checked && s.select, variant === "light" && s.light, className)}
      onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) onChange?.(!checked); }} {...rest}>
      <span className="wc-text-xs-semibold">{checked ? selectLabel : orderLabel}</span>
      <span className={s.knob} aria-hidden="true">{checked ? <ActionsIcon /> : <CartIcon />}</span>
    </button>
  );
});
