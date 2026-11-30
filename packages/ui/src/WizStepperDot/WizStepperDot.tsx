import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import s from "./WizStepperDot.module.css";

export interface WizStepperDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: State. Default "upcoming". */
  status?: "upcoming" | "active" | "completed";
  /** Figma: Color. Default "success". */
  tone?: "success" | "brand";
}

export const WizStepperDot = forwardRef<HTMLSpanElement, WizStepperDotProps>(function WizStepperDot(
  { status = "upcoming", tone = "success", className, ...rest },
  ref,
) {
  return (
    <span ref={ref} className={cx(s.root, s[status], tone === "brand" && s.brand, className)} {...rest}>
      {status === "active" && <span className={s.inner} />}
      {status === "completed" && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path transform="translate(2.5 3.5)" d="M 0 2.5 L 2.5 5 L 7.5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
});
