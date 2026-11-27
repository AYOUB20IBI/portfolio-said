import type { SVGProps } from "react";

/**
 * Custom SI monogram. Built from strokes so it can be "drawn" with
 * stroke-dashoffset in the preloader. `data-draw` marks drawable paths.
 */
export function Monogram({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className={className}
      {...rest}
    >
      {/* Frame */}
      <rect data-draw x="2" y="2" width="60" height="60" stroke="currentColor" strokeWidth="2.5" />
      {/* S built from geometric arcs */}
      <path
        data-draw
        d="M34 18 H22 a7 7 0 0 0 0 14 h6 a7 7 0 0 1 0 14 H14"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
      />
      {/* I */}
      <path data-draw d="M46 18 V46" stroke="currentColor" strokeWidth="5" strokeLinecap="square" />
      {/* Lime dot accent */}
      <rect data-accent x="42.5" y="49" width="7" height="7" fill="var(--color-accent)" />
    </svg>
  );
}
