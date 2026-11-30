import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { WizPilotLogo } from "../icons/WizPilotLogo";
import s from "./WizButton.module.css";

export type WizButtonVariant =
  | "black"
  | "black-outlined"
  | "error-outlined"
  | "white-outlined"
  | "text"
  | "wizpilot"
  | "wizpilot-ask"
  | "wizpilot-summarize";
export type WizButtonSize = "sm" | "md" | "lg";

export interface WizButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma: Variant. Default "black". */
  variant?: WizButtonVariant;
  /** Figma: Size. Default "sm". */
  size?: WizButtonSize;
  /** Figma: Icon Left (boolean + instance). Pass an icon element. */
  iconLeft?: ReactNode;
  /** Figma: Icon Right. */
  iconRight?: ReactNode;
  /** Figma: Icon Only. Children is the icon; give the button an aria-label (or wrap in WizTooltip asLabel). */
  iconOnly?: boolean;
  /** Figma: State=Loading. Keeps the width, shows a spinner and sets aria-busy. */
  loading?: boolean;
  /** Figma: Label. */
  children?: ReactNode;
}

const VARIANT_CLASS: Record<WizButtonVariant, string> = {
  black: s.black,
  "black-outlined": s.blackOutlined,
  "error-outlined": s.errorOutlined,
  "white-outlined": s.whiteOutlined,
  text: s.text,
  wizpilot: s.wizpilot,
  "wizpilot-ask": cx(s.wizpilotPill),
  "wizpilot-summarize": cx(s.wizpilotPill),
};

const LABEL_STYLE: Record<WizButtonVariant, Record<WizButtonSize, string>> = (() => {
  const base = { sm: "wc-text-xs-medium", md: "wc-text-sm-medium", lg: "wc-text-sm-medium" } as const;
  const big = { sm: "wc-text-xs-medium", md: "wc-text-sm-medium", lg: "wc-text-md-medium" } as const;
  return {
    black: base, "black-outlined": base, "error-outlined": base, "white-outlined": base,
    "wizpilot-ask": base, "wizpilot-summarize": base, text: big, wizpilot: big,
  };
})();

const DEFAULT_LABEL: Partial<Record<WizButtonVariant, string>> = {
  "wizpilot-ask": "Ask WizPilot",
  "wizpilot-summarize": "Summarize with WizPilot",
};

function Spinner() {
  return (
    <svg className={s.spinner} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M8 1a7 7 0 0 1 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export const WizButton = forwardRef<HTMLButtonElement, WizButtonProps>(function WizButton(
  {
    variant = "black",
    size = "sm",
    iconLeft,
    iconRight,
    iconOnly = false,
    loading = false,
    disabled,
    type = "button",
    className,
    children,
    ...rest
  },
  ref,
) {
  const pill = variant === "wizpilot-ask" || variant === "wizpilot-summarize";
  const label = children ?? DEFAULT_LABEL[variant];
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      data-variant={variant}
      data-size={size}
      className={cx(s.root, s[size], VARIANT_CLASS[variant], iconOnly && s.iconOnly, loading && s.loading, className)}
      {...rest}
    >
      {pill && !loading && (
        <span className={s.mark} aria-hidden="true">
          <WizPilotLogo />
        </span>
      )}
      {loading && <Spinner />}
      {iconOnly ? (
        <span className={s.icon}>{label}</span>
      ) : (
        <>
          {iconLeft && <span className={s.icon} aria-hidden="true">{iconLeft}</span>}
          <span className={cx(s.label, LABEL_STYLE[variant][size])}>{label}</span>
          {iconRight && <span className={s.icon} aria-hidden="true">{iconRight}</span>}
        </>
      )}
      {loading && <span className={s.srOnly}>Loading</span>}
    </button>
  );
});
