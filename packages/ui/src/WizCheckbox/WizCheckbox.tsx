import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { CheckIcon } from "../icons/CheckIcon";
import s from "./WizCheckbox.module.css";

export interface WizCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "color"> {
  /** Figma: Label text. Omit for Label=false (then pass aria-label). */
  label?: ReactNode;
  /** Figma: Color. Default "orange". */
  color?: "orange" | "black";
  /** Figma: Checked=Indeterminate. */
  indeterminate?: boolean;
  /** Figma: State=Error. Sets aria-invalid. */
  error?: boolean;
}

export const WizCheckbox = forwardRef<HTMLInputElement, WizCheckboxProps>(function WizCheckbox(
  { label, color = "orange", indeterminate = false, error = false, disabled, className, style, ...rest },
  ref,
) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <label
      className={cx(s.root, color === "black" && s.black, !label && s.noLabel, error && s.error, disabled && s.disabled, className)}
      style={style}
    >
      <span className={s.control}>
        <input
          ref={inner}
          type="checkbox"
          className={s.input}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-checked={indeterminate ? "mixed" : undefined}
          {...rest}
        />
        <span className={s.box} aria-hidden="true">
          <span className={s.mark}><CheckIcon /></span>
          <span className={s.dash} />
        </span>
      </span>
      {label && <span className="wc-text-sm-regular">{label}</span>}
    </label>
  );
});
