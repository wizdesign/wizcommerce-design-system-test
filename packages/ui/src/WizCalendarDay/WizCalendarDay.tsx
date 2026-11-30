import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cx } from "../utils/cx";
import s from "./WizCalendarDay.module.css";

export interface WizCalendarDayProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The day. A Date renders its day-of-month and a full-date accessible name. Figma: Date. */
  day: Date | number | string;
  /** Figma: State=Selected (also Range start / Range end). */
  selected?: boolean;
  /** Figma: State=Today. */
  today?: boolean;
  /** Figma: State=In range / Range start / Range end. */
  range?: "start" | "in" | "end";
  /** Figma: State=Outside month. */
  outsideMonth?: boolean;
}

export const WizCalendarDay = forwardRef<HTMLButtonElement, WizCalendarDayProps>(function WizCalendarDay(
  { day, selected = false, today = false, range, outsideMonth = false, type = "button", className, ...rest },
  ref,
) {
  const isDate = day instanceof Date;
  const label = isDate ? day.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : undefined;
  const sel = selected || range === "start" || range === "end";
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={sel}
      aria-current={today ? "date" : undefined}
      aria-label={rest["aria-label"] ?? label}
      className={cx(s.root, sel && s.selected, range === "in" && s.inRange, today && s.today, outsideMonth && s.outside, className)}
      {...rest}
    >
      <span className={sel ? "wc-text-sm-medium" : "wc-text-sm-regular"}>{isDate ? day.getDate() : day}</span>
      {today && sel && <span className={s.dot} aria-hidden="true" />}
    </button>
  );
});
