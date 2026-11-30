import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import s from "./WizStatusIcon.module.css";

export interface WizStatusIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: State. Default "success". */
  status?: "loading" | "success" | "error";
}

const LABEL = { loading: "Loading", success: "Success", error: "Error" };

export const WizStatusIcon = forwardRef<HTMLSpanElement, WizStatusIconProps>(function WizStatusIcon(
  { status = "success", className, ...rest },
  ref,
) {
  const hidden = rest["aria-hidden"] === true || rest["aria-hidden"] === "true";
  return (
    <span ref={ref} role={hidden ? undefined : "img"} aria-label={hidden ? undefined : rest["aria-label"] ?? LABEL[status]}
      className={cx(s.root, s[status], className)} {...rest}>
      {status === "success" && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path transform="translate(2.5 3.5)" d="M 0 2.5 L 2.5 5 L 7.5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {status === "error" && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M9 3 3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {status === "loading" && (
        <svg className={s.spin} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle className={s.track} cx="8" cy="8" r="7" strokeWidth="2" />
          <path d="M8 1A7 7 0 1 1 3.05 12.95" stroke="currentColor" strokeWidth="2" />
        </svg>
      )}
    </span>
  );
});
