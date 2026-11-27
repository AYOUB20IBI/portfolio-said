import type { ReactNode } from "react";

/**
 * Generated editorial compositions used as stand‑in visuals until real
 * project images are added. Pure SVG, so they cost nothing to load.
 */
const L = "#C8FF00";
const P = "#F5F5F0";
const D = "#0B0B0B";
const G = "#222222";

const crop = (
  <g stroke={P} strokeOpacity="0.35" strokeWidth="1">
    <path d="M20 4v12M4 20h12M380 4v12M396 20h-12M20 496v-12M4 480h12M380 496v-12M396 480h-12" />
  </g>
);

const meta = (a: string, b: string) => (
  <g fontFamily="var(--font-geist-mono), monospace" fontSize="10" fill={P} fillOpacity="0.6" letterSpacing="1.5">
    <text x="32" y="40">{a}</text>
    <text x="368" y="40" textAnchor="end">{b}</text>
  </g>
);

const variants: ((seed: number) => ReactNode)[] = [
  // 0 — Identité visuelle: construction grid + system of shapes
  () => (
    <>
      <rect width="400" height="500" fill={G} />
      <g stroke={P} strokeOpacity="0.12">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 50} 0V500`} />)}
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M0 ${i * 50}H400`} />)}
      </g>
      <circle cx="150" cy="250" r="100" fill="none" stroke={P} strokeWidth="2" />
      <rect x="200" y="150" width="100" height="200" fill={L} />
      <circle cx="250" cy="250" r="50" fill={D} />
      <rect x="100" y="380" width="200" height="16" fill={P} />
      <rect x="100" y="404" width="120" height="16" fill={P} fillOpacity="0.4" />
      {meta("ID / 01", "SYSTÈME")}
    </>
  ),
  // 1 — Logo: geometric construction
  () => (
    <>
      <rect width="400" height="500" fill={D} />
      <g fill="none" stroke={P} strokeOpacity="0.25">
        <circle cx="200" cy="250" r="150" />
        <circle cx="200" cy="250" r="100" />
        <circle cx="150" cy="200" r="50" />
        <circle cx="250" cy="300" r="50" />
        <path d="M0 250H400M200 0V500M50 100L350 400M350 100L50 400" />
      </g>
      <path d="M150 150a50 50 0 0 0 0 100h50a50 50 0 0 1 0 100h-50" fill="none" stroke={L} strokeWidth="28" />
      <rect x="235" y="150" width="28" height="200" fill={P} />
      {meta("LOGO / 02", "CONSTRUCTION")}
    </>
  ),
  // 2 — Packaging: dieline
  () => (
    <>
      <rect width="400" height="500" fill={G} />
      <g fill="none" stroke={L} strokeWidth="1.5">
        <rect x="120" y="120" width="160" height="220" />
        <rect x="40" y="120" width="80" height="220" />
        <rect x="280" y="120" width="80" height="220" />
        <path d="M120 120l20 -60h120l20 60M120 340l20 60h120l20 -60" />
      </g>
      <g stroke={P} strokeDasharray="6 6" strokeOpacity="0.5">
        <path d="M120 120V340M280 120V340" />
      </g>
      <rect x="140" y="160" width="120" height="120" fill={L} />
      <text x="200" y="232" textAnchor="middle" fontFamily="var(--font-geist), sans-serif" fontWeight="700" fontSize="44" fill={D}>
        PKG
      </text>
      <rect x="160" y="300" width="80" height="8" fill={P} />
      {meta("PACK / 03", "DIELINE")}
    </>
  ),
  // 3 — Affiche: oversized type and diagonal band
  () => (
    <>
      <rect width="400" height="500" fill={L} />
      <g fontFamily="var(--font-geist), sans-serif" fontWeight="700" fill={D} letterSpacing="-12">
        <text x="-10" y="210" fontSize="230">AF</text>
        <text x="-10" y="420" fontSize="230" fill="none" stroke={D} strokeWidth="2">FI</text>
      </g>
      <rect x="-40" y="300" width="520" height="40" fill={D} transform="rotate(-12 200 320)" />
      <text x="200" y="326" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="12" fill={L} letterSpacing="4" transform="rotate(-12 200 320)">
        AFFICHE · CAMPAGNE · AFFICHE · CAMPAGNE
      </text>
      <g fontFamily="var(--font-geist-mono), monospace" fontSize="10" fill={D} letterSpacing="1.5">
        <text x="32" y="476">POSTER / 04</text>
        <text x="368" y="476" textAnchor="end">70 × 100</text>
      </g>
    </>
  ),
  // 4 — Print: stacked pages and crop marks
  () => (
    <>
      <rect width="400" height="500" fill={D} />
      {crop}
      <rect x="110" y="110" width="190" height="270" fill={G} transform="rotate(-8 200 250)" />
      <rect x="110" y="110" width="190" height="270" fill={P} transform="rotate(4 200 250)" />
      <g transform="rotate(4 200 250)">
        <rect x="130" y="135" width="90" height="90" fill={L} />
        <rect x="130" y="245" width="150" height="6" fill={D} />
        <rect x="130" y="259" width="150" height="6" fill={D} fillOpacity="0.5" />
        <rect x="130" y="273" width="110" height="6" fill={D} fillOpacity="0.5" />
        <text x="280" y="360" textAnchor="end" fontFamily="var(--font-geist), sans-serif" fontWeight="700" fontSize="40" fill={D}>05</text>
      </g>
      {meta("PRINT / 05", "CMJN")}
    </>
  ),
  // 5 — Social media: post grid
  () => (
    <>
      <rect width="400" height="500" fill={G} />
      <rect x="95" y="60" width="210" height="380" rx="28" fill={D} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 110 + (i % 3) * 62;
        const y = 120 + Math.floor(i / 3) * 62;
        const fills = [L, P, G, D, L, G, P, G, L];
        return <rect key={i} x={x} y={y} width="56" height="56" rx="4" fill={fills[i]} stroke={P} strokeOpacity="0.15" />;
      })}
      <circle cx="130" cy="92" r="12" fill={L} />
      <rect x="150" y="86" width="80" height="6" fill={P} fillOpacity="0.6" />
      <rect x="110" y="320" width="180" height="90" rx="4" fill={L} />
      <text x="200" y="374" textAnchor="middle" fontFamily="var(--font-geist), sans-serif" fontWeight="700" fontSize="28" fill={D}>POST</text>
      {meta("SOCIAL / 06", "1080 × 1350")}
    </>
  ),
  // 6 — Retouche: halftone portrait silhouette
  () => (
    <>
      <rect width="400" height="500" fill={D} />
      {Array.from({ length: 18 * 22 }, (_, i) => {
        const cx = 20 + (i % 18) * 21;
        const cy = 20 + Math.floor(i / 18) * 21;
        const dx = (cx - 200) / 120;
        const dy = (cy - 230) / 150;
        const head = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
        const sh = cy > 360 ? Math.max(0, 1 - Math.abs(cx - 200) / 190) * 0.9 : 0;
        const r = Math.max(head, sh) * 9;
        return r > 0.6 ? <circle key={i} cx={cx} cy={cy} r={r} fill={P} /> : null;
      })}
      <path d="M90 140c40-60 180-70 220 10" fill="none" stroke={L} strokeWidth="2" strokeDasharray="4 6" />
      <circle cx="310" cy="150" r="6" fill={L} />
      {meta("RETOUCHE / 07", "MASQUE")}
    </>
  ),
  // 7 — Enseigne: storefront sign
  () => (
    <>
      <rect width="400" height="500" fill={G} />
      <rect x="40" y="330" width="320" height="170" fill={D} />
      <rect x="60" y="360" width="130" height="140" fill="none" stroke={P} strokeOpacity="0.3" />
      <rect x="210" y="360" width="130" height="140" fill="none" stroke={P} strokeOpacity="0.3" />
      <rect x="40" y="250" width="320" height="80" fill={L} />
      <text x="200" y="304" textAnchor="middle" fontFamily="var(--font-geist), sans-serif" fontWeight="700" fontSize="44" fill={D} letterSpacing="-1">ENSEIGNE</text>
      <g stroke={L} strokeOpacity="0.5">
        <path d="M100 250L60 160M200 250V140M300 250l40 -90" />
      </g>
      <circle cx="200" cy="120" r="16" fill={P} />
      {meta("SIGN / 08", "FAÇADE")}
    </>
  ),
];

export function ProjectArt({
  variant,
  className = "",
  title,
}: {
  variant: number;
  className?: string;
  title?: string;
}) {
  const render = variants[((variant % variants.length) + variants.length) % variants.length];
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {render(variant)}
    </svg>
  );
}
