import { forwardRef, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon";
import s from "./WizFilterDropdown.module.css";

export interface WizFilterDropdownProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onSelect"> {
  /** Figma: Type. Default "square". */
  variant?: "square" | "round";
  /** Figma: Size. Default "sm". */
  size?: "sm" | "md" | "lg";
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: State=Selected (orange dot). */
  selected?: boolean;
  /** Figma: Dropdown (chevron). Defaults to true when `options` are given. */
  dropdown?: boolean;
  /** Current value (marked in the list). */
  value?: string | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  options?: string[];
  onSelect?: (value: string) => void;
}

export const WizFilterDropdown = forwardRef<HTMLButtonElement, WizFilterDropdownProps>(function WizFilterDropdown(
  { variant = "square", size = "sm", label, selected = false, dropdown, value, open: openProp, onOpenChange, options, onSelect,
    disabled, className, onClick, onKeyDown, type = "button", ...rest },
  ref,
) {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = (o: boolean) => { if (openProp === undefined) setOpenState(o); onOpenChange?.(o); };
  const [active, setActive] = useState(0);
  const listId = useId();
  const wrap = useRef<HTMLSpanElement>(null);
  const hasMenu = !!options?.length;
  const showChevron = dropdown ?? hasMenu;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  });

  const pick = (v: string) => { onSelect?.(v); setOpen(false); };
  const keys = (e: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e);
    if (!hasMenu || e.defaultPrevented) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) { setOpen(true); setActive(Math.max(0, options!.indexOf(value ?? ""))); return; }
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + options!.length) % options!.length);
    } else if (open && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(options![active]); }
    else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); }
  };

  const text = size === "sm" ? "wc-text-xs-regular" : "wc-text-sm-regular";
  return (
    <span ref={wrap} className={s.wrap}>
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-haspopup={hasMenu ? "listbox" : undefined}
        aria-expanded={hasMenu ? open : undefined}
        aria-controls={hasMenu && open ? listId : undefined}
        aria-activedescendant={hasMenu && open ? `${listId}-${active}` : undefined}
        className={cx(s.root, s[size], variant === "round" && s.round, open && s.open, className)}
        onClick={(e) => { onClick?.(e); if (hasMenu && !e.defaultPrevented) setOpen(!open); }}
        onKeyDown={keys}
        {...rest}
      >
        {selected && <span className={s.dot} aria-hidden="true" />}
        <span className={text}>{label}</span>
        {showChevron && <span className={s.chevron} aria-hidden="true"><ChevronDownIcon /></span>}
      </button>
      {hasMenu && open && (
        <ul id={listId} role="listbox" className={s.menu}>
          {options!.map((o, i) => (
            <li key={o} id={`${listId}-${i}`} role="option" aria-selected={o === value}
              className={cx(s.option, i === active && s.active, text)}
              onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
              {o}
            </li>
          ))}
        </ul>
      )}
    </span>
  );
});
