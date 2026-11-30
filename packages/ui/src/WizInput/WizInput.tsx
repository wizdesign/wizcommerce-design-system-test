import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizInput.module.css";

export interface WizInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Figma: Variant. Default "outlined". */
  variant?: "outlined" | "filled";
  /** Figma: Size. Default "sm". */
  size?: "sm" | "md" | "lg";
  /** Figma: Label (+ Show label). */
  label?: ReactNode;
  /** Figma: Label placement. Default "above". */
  labelPlacement?: "above" | "inline";
  /** Figma: Helper text (+ Show helper text). */
  helperText?: ReactNode;
  /** Figma: State=Error. */
  error?: boolean;
  /** Figma: Leading icon. */
  leadingIcon?: ReactNode;
  /** Figma: Trailing icon. */
  trailingIcon?: ReactNode;
  /** Class for the outer wrapper (rest props go to the <input>). */
  wrapperClassName?: string;
}

export const WizInput = forwardRef<HTMLInputElement, WizInputProps>(function WizInput(
  { variant = "outlined", size = "sm", label, labelPlacement = "above", helperText, error = false, leadingIcon, trailingIcon,
    disabled, readOnly, id, wrapperClassName, className, value, defaultValue, ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const helperId = helperText ? `${inputId}-help` : undefined;
  const hasValue = (value ?? defaultValue ?? "") !== "";
  const big = size !== "sm";
  const labelText = big ? "wc-text-sm-medium" : "wc-text-xs-medium";
  const inputText = big ? "wc-text-md-regular" : "wc-text-sm-regular";
  const inline = labelPlacement === "inline";

  const input = (
    <input
      ref={ref}
      id={inputId}
      className={cx(s.input, inputText, className)}
      disabled={disabled}
      readOnly={readOnly}
      aria-invalid={error || undefined}
      aria-describedby={helperId}
      value={value}
      defaultValue={defaultValue}
      {...rest}
    />
  );

  return (
    <div
      className={cx(s.root, s[variant], s[size], inline && s.inline, hasValue && s.hasValue, error && s.error,
        disabled && s.disabled, readOnly && s.readOnly, wrapperClassName)}
    >
      {label && !inline && <label htmlFor={inputId} className={cx(s.label, labelText)}>{label}</label>}
      <div className={s.field}>
        {label && inline && variant === "outlined" && (
          <label htmlFor={inputId} className={cx(s.notch, big ? "wc-text-xs-medium" : "wc-text-2xs-medium")}>{label}</label>
        )}
        {leadingIcon && <span className={s.icon} aria-hidden="true">{leadingIcon}</span>}
        {label && inline && variant === "filled" ? (
          <span className={s.stack}>
            <label htmlFor={inputId} className={cx(s.notchLabel, big ? "wc-text-xs-medium" : "wc-text-2xs-medium")}>{label}</label>
            {input}
          </span>
        ) : input}
        {trailingIcon && <span className={s.icon}>{trailingIcon}</span>}
      </div>
      {helperText && <span id={helperId} className={cx(s.helper, "wc-text-xs-regular")}>{helperText}</span>}
    </div>
  );
});
