import {
  cloneElement, forwardRef, isValidElement, useCallback, useEffect, useId, useRef, useState,
  type HTMLAttributes, type ReactElement, type ReactNode,
} from "react";
import { cx } from "../utils/cx";
import s from "./WizTooltip.module.css";

export interface WizTooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "content"> {
  /** Figma: Text. */
  content: ReactNode;
  /** Figma: Size. Default "sm". */
  size?: "sm" | "md" | "lg";
  /** Show delay in ms (hover only; focus shows immediately). Default 500. */
  delay?: number;
  /** Use the tooltip as the trigger's accessible name (aria-labelledby) instead of a description. */
  asLabel?: boolean;
  /** Side of the trigger. Default "top". */
  placement?: "top" | "bottom";
  /** A single focusable element. */
  children: ReactElement;
}

const TEXT: Record<"sm" | "md" | "lg", string> = { sm: "wc-text-xs-medium", md: "wc-text-sm-medium", lg: "wc-text-md-medium" };

export const WizTooltip = forwardRef<HTMLSpanElement, WizTooltipProps>(function WizTooltip(
  { content, size = "sm", delay = 500, asLabel = false, placement = "top", className, children, ...rest },
  ref,
) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const clear = () => { if (timer.current) clearTimeout(timer.current); };
  const show = useCallback((wait: number) => { clear(); timer.current = setTimeout(() => setOpen(true), wait); }, []);
  const hide = useCallback(() => { clear(); setOpen(false); }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, hide]);
  useEffect(() => clear, []);

  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        [asLabel ? "aria-labelledby" : "aria-describedby"]: id,
      })
    : children;

  return (
    <span
      ref={ref}
      className={cx(s.anchor, className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && show(delay)}
      onPointerLeave={hide}
      onFocus={(e) => (e.target as HTMLElement).matches(":focus-visible") && show(0)}
      onBlur={hide}
      {...rest}
    >
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={cx(s.tip, s[size], placement === "bottom" && s.bottom, open && s.open, TEXT[size])}
      >
        {content}
      </span>
    </span>
  );
});
