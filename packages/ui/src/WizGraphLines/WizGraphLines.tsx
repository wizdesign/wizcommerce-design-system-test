import { forwardRef, type SVGProps } from "react";
import { cx } from "../utils/cx";
import s from "./WizGraphLines.module.css";

export interface WizGraphLinesProps extends SVGProps<SVGSVGElement> {
  /** Figma: Trend. Default "up". */
  trend?: "up" | "flat" | "down";
  /** Figma: Tone. Default "accent". */
  tone?: "accent" | "neutral" | "positive" | "negative";
}

// Paths copied from the Figma vectors (88×26 frame).
const PATH = {
  up: { y: 8, d: "M 0 10.399 C 6.300 10.399 6.300 8.5 12.600 8.5 C 18.900 8.5 18.900 9.5 25.100 9.5 C 31.400 9.5 31.400 6.599 37.700 6.599 C 44.000 6.599 43.999 5.599 50.299 5.599 C 56.599 5.599 56.600 4.700 62.900 4.700 C 69.100 4.700 69.100 2.799 75.400 2.799 C 81.700 2.799 81.699 0 88 0" },
  flat: { y: 11.5, d: "M 0 1.5 C 5.5 -0.5 11 -0.5 16.5 1.5 C 22 3.5 27.5 3.5 33 1.5 C 38.5 -0.5 44 -0.5 49.5 1.5 C 55 3.5 60.5 3.5 66 1.5 C 71.5 -0.5 77 -0.5 82.5 1.5 C 84.5 2.199 86.299 2.5 88 2.5" },
  down: { y: 8, d: "M 0 0 C 6.300 0 6.300 1.899 12.600 1.899 C 18.900 1.899 18.900 2.799 25.100 2.799 C 31.400 2.799 31.400 4.799 37.700 4.799 C 44.000 4.799 43.999 5.699 50.299 5.699 C 56.599 5.699 56.600 7.600 62.900 7.600 C 69.100 7.600 69.100 9.100 75.400 9.100 C 81.700 9.100 81.699 10.5 88 10.5" },
};

/** Decorative sparkline. Pass aria-hidden (or role="img" + aria-label if it carries meaning). */
export const WizGraphLines = forwardRef<SVGSVGElement, WizGraphLinesProps>(function WizGraphLines(
  { trend = "up", tone = "accent", className, ...rest },
  ref,
) {
  const p = PATH[trend];
  return (
    <svg ref={ref} viewBox="0 0 88 26" fill="none" focusable="false" className={cx(s.root, tone !== "accent" && s[tone], className)} {...rest}>
      <path transform={`translate(0 ${p.y})`} d={p.d} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
});
