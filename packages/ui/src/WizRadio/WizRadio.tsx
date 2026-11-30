import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizRadio.module.css";

export interface WizRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Figma: Label text. Omit for Label=false (then pass aria-label). */
  label?: ReactNode;
  /** Figma: State=Error. */
  error?: boolean;
}

export const WizRadio = forwardRef<HTMLInputElement, WizRadioProps>(function WizRadio(
  { label, error = false, disabled, className, style, ...rest },
  ref,
) {
  return (
    <label className={cx(s.root, !label && s.noLabel, error && s.error, disabled && s.disabled, className)} style={style}>
      <span className={s.control}>
        <input ref={ref} type="radio" className={s.input} disabled={disabled} aria-invalid={error || undefined} {...rest} />
        <span className={s.ring} aria-hidden="true" />
      </span>
      {label && <span className="wc-text-sm-regular">{label}</span>}
    </label>
  );
});
