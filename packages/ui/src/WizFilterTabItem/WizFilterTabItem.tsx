import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizFilterTabItem.module.css";

export interface WizFilterTabItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Count. */
  count?: number | string;
  /** Figma: Applied (orange dot). Default false. */
  applied?: boolean;
  /** Figma: State=Selected. */
  selected?: boolean;
}

/** Vertical filter-group tab. Use inside role="tablist" aria-orientation="vertical". */
export const WizFilterTabItem = forwardRef<HTMLButtonElement, WizFilterTabItemProps>(function WizFilterTabItem(
  { label, count, applied = false, selected = false, role = "tab", type = "button", className, ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} role={role} aria-selected={role === "tab" ? selected : undefined}
      className={cx(s.root, selected && s.selected, className)} {...rest}>
      <span className={s.group}>
        {applied && <span className={s.dot} aria-hidden="true" />}
        <span className={cx(s.label, "wc-text-xs-regular")}>{label}</span>
      </span>
      {count !== undefined && <span className={cx(s.count, "wc-text-xs-regular")}>{count}</span>}
    </button>
  );
});
