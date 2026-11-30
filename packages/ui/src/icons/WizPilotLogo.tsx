import { forwardRef, useId, type SVGProps } from "react";

/**
 * WizPilot mark (from WizButton "WizPilot Ask"). The Figma gradient uses raw colours that are
 * not tokens (#9d8bff → #f899f2 → #f9c597 → #ff9c5e); kept as brand artwork and flagged in REPORT.md.
 */
export const WizPilotLogo = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function WizPilotLogo(props, ref) {
  const id = useId().replace(/:/g, "");
  return (
    <svg ref={ref} width={11} height={13} viewBox="0 0 11 13" fill="none" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`wp${id}`} x1="0" y1="0" x2="11" y2="13" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9d8bff" />
          <stop offset="0.33" stopColor="#f899f2" />
          <stop offset="0.73" stopColor="#f9c597" />
          <stop offset="1" stopColor="#ff9c5e" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#wp${id})`}
        d="M 10.538 2.920 L 5.480 0 L 0.421 2.920 C 0.161 3.070 0 3.348 0 3.649 L 0 9.003 C 0 9.304 0.160 9.582 0.421 9.733 L 5.480 12.653 L 10.538 9.733 C 10.798 9.582 10.960 9.304 10.960 9.003 L 10.960 3.651 C 10.960 3.349 10.799 3.071 10.538 2.921 L 10.538 2.920 Z M 4.446 5.115 L 4.446 8.239 C 4.446 8.289 4.420 8.334 4.378 8.359 L 2.695 9.329 C 2.603 9.382 2.490 9.315 2.490 9.210 L 2.490 4.020 C 2.490 3.971 2.516 3.926 2.558 3.901 L 5.949 1.943 C 6.041 1.891 6.154 1.957 6.154 2.063 L 6.154 4.050 C 6.154 4.100 6.128 4.145 6.086 4.169 L 4.491 5.091 L 4.446 5.117 L 4.446 5.115 Z M 8.469 8.635 C 8.469 8.684 8.443 8.730 8.401 8.754 L 5.010 10.712 C 4.918 10.764 4.805 10.698 4.805 10.593 L 4.805 5.403 C 4.805 5.354 4.831 5.308 4.873 5.284 L 8.264 3.326 C 8.356 3.273 8.469 3.340 8.469 3.445 L 8.469 8.635 Z"
      />
    </svg>
  );
});
