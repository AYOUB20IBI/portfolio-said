import Image from "next/image";
import { site } from "@/content/site";

/**
 * Portrait with monochrome treatment. Until a real cut‑out photo is
 * provided (site.portrait.available), a neutral silhouette is shown.
 */
export function Portrait({ priority = false, sizes = "(min-width: 768px) 40vw, 80vw" }: { priority?: boolean; sizes?: string }) {
  const { portrait } = site;

  if (portrait.available) {
    return (
      <Image
        src={portrait.src}
        alt={portrait.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain object-bottom"
        style={{ filter: "grayscale(1) contrast(1.12) brightness(0.98)" }}
      />
    );
  }

  return (
    <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" role="img" aria-label="Emplacement du portrait de Said Ibidarne">
      <defs>
        <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.3" fill="#F5F5F0" fillOpacity="0.22" />
        </pattern>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.75" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="fadeMask">
          <rect width="400" height="520" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#fadeMask)">
        <path
          d="M200 70c-58 0-96 46-96 108 0 46 18 86 46 108v34c-70 14-128 54-150 120v80h400v-80c-22-66-80-106-150-120v-34c28-22 46-62 46-108 0-62-38-108-96-108z"
          fill="#1A1A1A"
        />
        <path
          d="M200 70c-58 0-96 46-96 108 0 46 18 86 46 108v34c-70 14-128 54-150 120v80h400v-80c-22-66-80-106-150-120v-34c28-22 46-62 46-108 0-62-38-108-96-108z"
          fill="url(#dots)"
          stroke="#C8FF00"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
      </g>
      <text x="200" y="210" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="10" letterSpacing="2" fill="#F5F5F0" fillOpacity="0.55">
        VOTRE PORTRAIT
      </text>
      <text x="200" y="226" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="8" letterSpacing="1" fill="#C8FF00" fillOpacity="0.8">
        /public/images/portrait.png
      </text>
    </svg>
  );
}
