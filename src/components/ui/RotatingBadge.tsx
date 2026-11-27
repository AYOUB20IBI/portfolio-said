import type { ReactNode } from "react";

/** Circular rotating typography with an optional centered element. */
export function RotatingBadge({
  text,
  size = 132,
  children,
  className = "",
}: {
  text: string;
  size?: number;
  children?: ReactNode;
  className?: string;
}) {
  const id = `circle-${text.length}-${size}`;
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" />
        </defs>
        <text fontSize="8.2" letterSpacing="2.4" fill="currentColor" fontFamily="var(--font-geist-mono), monospace" fontWeight="500">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}
