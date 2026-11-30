import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon";
import s from "./WizBadge.module.css";

export type WizBadgeType = "filled" | "indicator" | "outlined" | "inline";
export type WizBadgeColor = "green" | "red" | "yellow" | "purple" | "blue" | "neutral" | "orange" | "neutral-inverse";

export interface WizBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "color"> {
  /** Figma: Type. "indicator" = "Filled with indicator". Default "filled". */
  type?: WizBadgeType;
  /** Figma: Color. Default "green". "neutral-inverse" exists only for type "filled". */
  color?: WizBadgeColor;
  /** Figma: Size. Default "sm". */
  size?: "sm" | "md";
  /** Figma: Shape. Default "rounded". */
  shape?: "rounded" | "squared";
  /** Figma: Icon Position. Default "trailing". The status dot sits on the opposite side. */
  iconPosition?: "trailing" | "leading";
  /** Figma: Info Icon. Shows the info icon (or `icon`). */
  infoIcon?: boolean;
  /** Figma: Dot Icon. Status dot for indicator / outlined / inline types. Default true. */
  dot?: boolean;
  /** Figma: Icon (instance swap). Replaces the info icon. */
  icon?: ReactNode;
  /** Figma: Label. */
  children?: ReactNode;
}

const COLOR: Record<WizBadgeColor, string> = {
  green: s.green, red: s.red, yellow: s.yellow, purple: s.purple, blue: s.blue,
  neutral: s.neutral, orange: s.orange, "neutral-inverse": s.neutralInverse,
};

export const WizBadge = forwardRef<HTMLSpanElement, WizBadgeProps>(function WizBadge(
  { type = "filled", color = "green", size = "sm", shape = "rounded", iconPosition = "trailing",
    infoIcon = false, dot = true, icon, className, children, ...rest },
  ref,
) {
  const showDot = dot && type !== "filled";
  const showIcon = infoIcon || !!icon;
  const iconEl = showIcon ? <span className={s.icon} aria-hidden="true">{icon ?? <InfoCircleIcon />}</span> : null;
  const dotEl = showDot ? <span className={s.dot} aria-hidden="true" /> : null;
  const labelClass =
    type === "inline"
      ? size === "md" ? "wc-text-xs-semibold" : "wc-text-2xs-semibold"
      : size === "md" ? "wc-text-xs-medium" : "wc-text-2xs-medium";
  return (
    <span
      ref={ref}
      className={cx(s.root, s[type], COLOR[color], size === "md" && s.md, shape === "squared" && s.squared, className)}
      {...rest}
    >
      {iconPosition === "leading" ? iconEl : dotEl}
      <span className={labelClass}>{children}</span>
      {iconPosition === "leading" ? dotEl : iconEl}
    </span>
  );
});
