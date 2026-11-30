import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizVariantSwatch.module.css";

export interface WizVariantSwatchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect" | "content"> {
  /** Figma: Content. Default "image". */
  content?: "image" | "color" | "text";
  /** Figma: Size. Default "md". */
  size?: "sm" | "md" | "lg";
  /** Image URL (content="image"). */
  src?: string;
  /** Product colour value (content="color"). Data, not a DS token. */
  swatch?: string;
  /** Figma: Label text (variant name). For content="text" it is shown inside the box. */
  label: ReactNode;
  /** Figma: Label (boolean). Default true. */
  showLabel?: boolean;
  /** Figma: Caption (content="text" only). */
  caption?: ReactNode;
  /** Figma: State=Selected. */
  selected?: boolean;
  /** Figma: State=Unavailable. */
  unavailable?: boolean;
  onSelect?: () => void;
}

/** Variant option. Renders role="radio" — place inside role="radiogroup". */
export const WizVariantSwatch = forwardRef<HTMLButtonElement, WizVariantSwatchProps>(function WizVariantSwatch(
  { content = "image", size = "md", src, swatch, label, showLabel = true, caption, selected = false, unavailable = false, onSelect, onClick,
    type = "button", role = "radio", className, ...rest },
  ref,
) {
  const textSize = size === "sm" ? "wc-text-sm-regular" : size === "md" ? "wc-text-md-regular" : "wc-text-lg-regular";
  const bg = content === "image" && src ? { backgroundImage: `url("${src}")` } : content === "color" && swatch ? { backgroundColor: swatch } : undefined;
  return (
    <button ref={ref} type={type} role={role} aria-checked={role === "radio" ? selected : undefined} aria-disabled={unavailable || undefined}
      className={cx(s.root, s[size], content === "text" && s.text, selected && s.selected, unavailable && s.unavailable, className)}
      onClick={(e) => { onClick?.(e); if (!unavailable && !e.defaultPrevented) onSelect?.(); }} {...rest}>
      <span className={s.box} style={bg}>
        {content === "text" && <span className={textSize}>{label}</span>}
        {unavailable && (
          <svg className={s.strike} viewBox="0 0 60 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60 60 0" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
      </span>
      {showLabel && content !== "text" && <span className={cx(s.label, "wc-text-xs-regular")}>{label}</span>}
      {content === "text" && caption && <span className={cx(s.label, "wc-text-xs-regular")}>{caption}</span>}
    </button>
  );
});
