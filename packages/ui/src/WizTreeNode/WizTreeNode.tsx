import { forwardRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { WizCheckbox } from "../WizCheckbox/WizCheckbox";
import s from "./WizTreeNode.module.css";

export interface WizTreeNodeProps extends Omit<HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Count (+ Show count). Numbers render as "(n)". */
  count?: number | string;
  /** Figma: Depth (1-based aria-level; level 1 = Depth 0). Default 1. */
  level?: 1 | 2 | 3;
  /** Figma: HasChildren. */
  hasChildren?: boolean;
  /** Figma: Expanded. */
  expanded?: boolean;
  onToggle?: () => void;
  checked?: boolean;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Figma: State=Disabled. */
  disabled?: boolean;
  /** Child nodes (render inside role="group" when expanded). */
  children?: ReactNode;
}

/** One row of a checkbox tree. Focus the row (role="treeitem"): Space toggles the check, ←/→ collapse/expand. */
export const WizTreeNode = forwardRef<HTMLDivElement, WizTreeNodeProps>(function WizTreeNode(
  { label, count, level = 1, hasChildren = false, expanded = false, onToggle, checked = false, indeterminate = false, onCheckedChange,
    disabled = false, className, children, onKeyDown, tabIndex = 0, ...rest },
  ref,
) {
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.target !== e.currentTarget || disabled) return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); onCheckedChange?.(!checked); }
    else if (e.key === "ArrowRight" && hasChildren && !expanded) { e.preventDefault(); onToggle?.(); }
    else if (e.key === "ArrowLeft" && hasChildren && expanded) { e.preventDefault(); onToggle?.(); }
  };
  const countText = count === undefined ? null : typeof count === "number" ? `(${count.toLocaleString("en-US")})` : count;
  return (
    <div
      ref={ref}
      role="treeitem"
      aria-level={level}
      aria-expanded={hasChildren ? expanded : undefined}
      aria-checked={indeterminate ? "mixed" : checked}
      aria-disabled={disabled || undefined}
      tabIndex={tabIndex}
      className={cx(s.item, className)}
      onKeyDown={keys}
      {...rest}
    >
      <div className={cx(s.row, level === 2 && s.l1, level === 3 && s.l2, disabled && s.disabled)}
        onClick={() => !disabled && onCheckedChange?.(!checked)}>
        <span className={s.toggle} aria-hidden="true"
          onClick={(e) => { e.stopPropagation(); if (!disabled && hasChildren) onToggle?.(); }}>
          {hasChildren && (
            <span className={s.circle}>
              <svg viewBox="0 0 8 8" fill="none">
                <path d="M0 4h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                {!expanded && <path d="M4 0v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
              </svg>
            </span>
          )}
        </span>
        <span className={s.check} aria-hidden="true">
          <WizCheckbox tabIndex={-1} checked={checked} indeterminate={indeterminate} disabled={disabled} readOnly aria-hidden="true" />
        </span>
        <span className={cx(s.label, "wc-text-sm-regular")}>{label}</span>
        {countText && <span className={cx(s.count, "wc-text-sm-regular")}>{countText}</span>}
      </div>
      {children}
    </div>
  );
});
