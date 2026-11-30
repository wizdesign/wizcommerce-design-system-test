import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon";
import s from "./WizTab.module.css";

export type WizTabVariant = "chip" | "chip-rounded" | "chip-square" | "segment" | "segment-icon" | "segment-small" | "underline";

export interface WizTabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type. Default "chip". */
  variant?: WizTabVariant;
  /** Figma: State=Active. Sets aria-selected when role="tab". */
  selected?: boolean;
  /** Figma: Count. */
  count?: number | string;
  /** Figma: Red Notification ("alert") / Grey Notification ("count"). Shown when `count` is set. */
  badge?: "alert" | "count";
  /** Figma: Chevron. */
  chevron?: boolean;
  /** Icon for variant "segment-icon" (Figma swaps list-view / grid-view). */
  icon?: ReactNode;
  /** Figma: Label. */
  children?: ReactNode;
}

const VARIANT: Record<WizTabVariant, string> = {
  chip: s.chip, "chip-rounded": s.chipRounded, "chip-square": s.chipSquare, segment: s.segment,
  "segment-icon": s.segmentIcon, "segment-small": s.segmentSmall, underline: s.underline,
};

export const WizTab = forwardRef<HTMLButtonElement, WizTabProps>(function WizTab(
  { variant = "chip", selected = false, count, badge = "count", chevron = false, icon, disabled, type = "button",
    role = "tab", className, children, ...rest },
  ref,
) {
  const textClass = variant === "segment-small" ? "wc-text-xs-medium" : "wc-text-sm-medium";
  return (
    <button
      ref={ref}
      type={type}
      role={role}
      aria-selected={role === "tab" ? selected : undefined}
      aria-pressed={role === "button" ? selected : undefined}
      disabled={disabled}
      className={cx(s.root, VARIANT[variant], selected && s.selected, className)}
      {...rest}
    >
      {variant === "segment-icon" ? (
        <span className={s.icon} aria-hidden="true">{icon}</span>
      ) : (
        <span className={textClass}>{children}</span>
      )}
      {chevron && <span className={s.chevron} aria-hidden="true"><ChevronDownIcon /></span>}
      {count !== undefined && count !== null && count !== "" && (
        <span className={cx(s.count, badge === "alert" ? s.alert : s.total, "wc-text-xs-semibold")}>{count}</span>
      )}
    </button>
  );
});
