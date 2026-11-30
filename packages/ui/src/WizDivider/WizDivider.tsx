import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import s from "./WizDivider.module.css";

export interface WizDividerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Orientation. Default "horizontal". */
  orientation?: "horizontal" | "vertical";
  /** Purely visual divider (hidden from assistive tech). Default false. */
  decorative?: boolean;
}

export const WizDivider = forwardRef<HTMLDivElement, WizDividerProps>(function WizDivider(
  { orientation = "horizontal", decorative = false, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role={decorative ? "presentation" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cx(s.root, s[orientation], className)}
      {...rest}
    />
  );
});
