import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizWeekDay.module.css";

export interface WizWeekDayProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Figma: Weekday. */
  weekday: ReactNode;
  /** Figma: Date. */
  date: ReactNode;
  /** Figma: State=Selected. */
  selected?: boolean;
  /** Figma: State=Today. */
  isToday?: boolean;
  /** Called on click (when not disabled). */
  onSelect?: () => void;
}

/** One day in a week strip. Renders role="option" — put it inside role="listbox". */
export const WizWeekDay = forwardRef<HTMLButtonElement, WizWeekDayProps>(function WizWeekDay(
  { weekday, date, selected = false, isToday = false, onSelect, onClick, disabled, type = "button", role = "option", className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      role={role}
      aria-selected={role === "option" ? selected : undefined}
      aria-current={isToday ? "date" : undefined}
      disabled={disabled}
      className={cx(s.root, selected && s.selected, isToday && !selected && s.today, className)}
      onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) onSelect?.(); }}
      {...rest}
    >
      <span className={cx(s.weekday, "wc-text-2xs-semibold")}>{weekday}</span>
      <span className={cx(s.date, "wc-text-md-semibold")}>{date}</span>
      {isToday && selected && <span className={s.dot} aria-hidden="true" />}
    </button>
  );
});
