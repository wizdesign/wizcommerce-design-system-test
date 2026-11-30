import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizKeyValueRow.module.css";

export interface WizKeyValueRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Label. Rendered as <dt>. Place rows inside a <dl>. */
  label: ReactNode;
  /** Figma: Value. Rendered as <dd>. */
  value: ReactNode;
}

export const WizKeyValueRow = forwardRef<HTMLDivElement, WizKeyValueRowProps>(function WizKeyValueRow(
  { label, value, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx(s.root, className)} {...rest}>
      <dt className={cx(s.label, "wc-text-sm-regular")}>{label}</dt>
      <dd className={cx(s.value, "wc-text-sm-regular")}>{value}</dd>
    </div>
  );
});
