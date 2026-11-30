import { forwardRef, type SVGProps } from "react";

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Rendered width and height in px. Defaults to the Figma icon frame size. */
  size?: number | string;
}

/** Factory for stroke icons exported from the Figma Iconography page (colour = currentColor). */
export function createIcon(name: string, viewBox: number, body: JSX.Element) {
  const C = forwardRef<SVGSVGElement, IconProps>(function Icon({ size = viewBox, ...rest }, ref) {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={`0 0 ${viewBox} ${viewBox}`}
        fill="none"
        aria-hidden={rest["aria-label"] ? undefined : true}
        focusable="false"
        {...rest}
      >
        {body}
      </svg>
    );
  });
  C.displayName = name;
  return C;
}
