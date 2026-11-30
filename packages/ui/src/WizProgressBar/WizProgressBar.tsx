import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import s from "./WizProgressBar.module.css";

export interface WizProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100. */
  value: number;
  /** Figma: Variant. Default "default". */
  variant?: "default" | "warning" | "critical" | "brand";
  /** Figma: Size. Default "lg". */
  size?: "sm" | "lg";
}

export const WizProgressBar = forwardRef<HTMLDivElement, WizProgressBarProps>(function WizProgressBar(
  { value, variant = "default", size = "lg", className, ...rest },
  ref,
) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v)}
      className={cx(s.root, size === "sm" && s.sm, variant !== "default" && s[variant], className)}
      {...rest}
    >
      <span className={s.fill} style={{ width: `calc(${v}% + 2px)` }} />
    </div>
  );
});
