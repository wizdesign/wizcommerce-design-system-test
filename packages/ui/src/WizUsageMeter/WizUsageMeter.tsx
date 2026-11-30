import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import s from "./WizUsageMeter.module.css";

export type WizUsageMeterState = "onTrack" | "overPlan" | "paused";

export interface WizUsageMeterProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: State. Default "onTrack". */
  state?: WizUsageMeterState;
  used: number;
  plan: number;
  /** Overage cap (≥ plan). */
  cap: number;
  /** Figma: Plan label. */
  planLabel?: ReactNode;
  /** Figma: Cap label. */
  capLabel?: ReactNode;
}

export const WizUsageMeter = forwardRef<HTMLDivElement, WizUsageMeterProps>(function WizUsageMeter(
  { state = "onTrack", used, plan, cap, planLabel, capLabel, className, ...rest },
  ref,
) {
  const safeCap = Math.max(cap, plan, 1);
  const planShare = (plan / safeCap) * 100;
  const planUsed = state === "onTrack" ? Math.min(used / plan, 1) * 100 : 100;
  const overUsed = state === "paused" ? 100 : state === "overPlan" ? Math.min(Math.max(used - plan, 0) / Math.max(safeCap - plan, 1), 1) * 100 : 0;
  const stateText = state === "overPlan" ? "Over plan" : state === "paused" ? "Paused" : null;
  return (
    <div
      ref={ref}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={safeCap}
      aria-valuenow={Math.min(used, safeCap)}
      aria-valuetext={`${used.toLocaleString()} used of ${plan.toLocaleString()} plan${stateText ? `, ${stateText.toLowerCase()}` : ""}`}
      className={cx(s.root, state === "overPlan" && s.overPlan, state === "paused" && s.paused, className)}
      {...rest}
    >
      <div className={s.track} aria-hidden="true">
        <span className={cx(s.seg, s.plan)} style={{ flex: `${planShare} 1 0` }}><span className={s.used} style={{ width: `${planUsed}%` }} /></span>
        <span className={cx(s.seg, s.over)} style={{ flex: `${100 - planShare} 1 0` }}><span className={cx(s.used, s.overUsed)} style={{ width: `${overUsed}%` }} /></span>
      </div>
      <div className={s.labels}>
        <span className={cx(s.labelCell, stateText && s.split)} style={{ flex: `${planShare} 1 0` }}>
          {stateText && <span className={cx(s.state, "wc-text-xs-medium")}>{stateText}</span>}
          <span className="wc-text-xs-regular">{planLabel ?? `${plan.toLocaleString("en-US")} plan`}</span>
        </span>
        <span className={s.labelCell} style={{ flex: `${100 - planShare} 1 0` }}>
          <span className={cx(s.cap, "wc-text-xs-regular")}>{capLabel ?? `${cap.toLocaleString("en-US")} overage cap`}</span>
        </span>
      </div>
    </div>
  );
});
