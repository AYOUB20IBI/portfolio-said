"use client";

import { useId, type ReactNode } from "react";

/**
 * Generated mockup scenes for concept projects (fictional brands).
 * Square 800 × 800 artboard, content kept central so any crop works.
 */

export type Brand = {
  name: string;
  tagline: string;
  /** 1 to 3 letters used for the mark */
  mark: string;
  markShape: "circle" | "square" | "arch" | "diamond";
  /** [background, accent, ink, light] */
  colors: [string, string, string, string];
};

export type Scene = "cover" | "cards" | "poster" | "pack" | "social" | "sign" | "photo" | "stationery";

const SANS = "var(--font-geist), sans-serif";
const MONO = "var(--font-geist-mono), monospace";

function Mark({ brand, x, y, size, fill, ink }: { brand: Brand; x: number; y: number; size: number; fill: string; ink: string }) {
  const r = size / 2;
  const shape: Record<Brand["markShape"], ReactNode> = {
    circle: <circle cx={x} cy={y} r={r} fill={fill} />,
    square: <rect x={x - r} y={y - r} width={size} height={size} fill={fill} />,
    arch: <path d={`M${x - r} ${y + r}V${y}a${r} ${r} 0 0 1 ${size} 0V${y + r}z`} fill={fill} />,
    diamond: <path d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}z`} fill={fill} />,
  };
  const fs = size * (brand.mark.length > 2 ? 0.32 : brand.mark.length > 1 ? 0.42 : 0.6);
  return (
    <g>
      {shape[brand.markShape]}
      <text x={x} y={y + fs * 0.36 + (brand.markShape === "arch" ? r * 0.25 : 0)} textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize={fs} fill={ink} letterSpacing={-fs * 0.04}>
        {brand.mark}
      </text>
    </g>
  );
}

const shadow = (id: string) => (
  <filter id={id} x="-20%" y="-20%" width="140%" height="160%">
    <feDropShadow dx="0" dy="24" stdDeviation="22" floodColor="#000" floodOpacity="0.55" />
  </filter>
);

const scenes: Record<Scene, (b: Brand, uid: string) => ReactNode> = {
  cover: (b) => {
    const [bg, accent, ink, light] = b.colors;
    return (
      <>
        <rect width="800" height="800" fill={bg} />
        <g stroke={light} strokeOpacity="0.1">
          {Array.from({ length: 9 }, (_, i) => <path key={`v${i}`} d={`M${i * 100} 0V800`} />)}
          {Array.from({ length: 9 }, (_, i) => <path key={`h${i}`} d={`M0 ${i * 100}H800`} />)}
        </g>
        <circle cx="400" cy="360" r="190" fill="none" stroke={accent} strokeOpacity="0.5" />
        <Mark brand={b} x={400} y={360} size={220} fill={accent} ink={ink} />
        <text x="400" y="560" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="58" fill={light} letterSpacing="-2">
          {b.name}
        </text>
        <text x="400" y="598" textAnchor="middle" fontFamily={MONO} fontSize="14" fill={light} fillOpacity="0.6" letterSpacing="4">
          {b.tagline.toUpperCase()}
        </text>
      </>
    );
  },
  cards: (b, uid) => {
    const [bg, accent, ink, light] = b.colors;
    return (
      <>
        <defs>{shadow(`s${uid}`)}</defs>
        <rect width="800" height="800" fill="#1a1a1a" />
        <g filter={`url(#s${uid})`} transform="rotate(-14 400 400)">
          <rect x="170" y="250" width="420" height="250" rx="6" fill={bg} />
          <Mark brand={b} x={380} y={350} size={110} fill={accent} ink={ink} />
          <text x="380" y="455" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="26" fill={light}>{b.name}</text>
        </g>
        <g filter={`url(#s${uid})`} transform="rotate(8 400 400)">
          <rect x="230" y="360" width="420" height="250" rx="6" fill={light} />
          <rect x="230" y="360" width="16" height="250" fill={accent} />
          <text x="280" y="430" fontFamily={SANS} fontWeight="700" fontSize="24" fill={bg}>Prénom Nom</text>
          <text x="280" y="458" fontFamily={MONO} fontSize="13" fill={bg} fillOpacity="0.6">Fonction</text>
          <g fontFamily={MONO} fontSize="12" fill={bg} fillOpacity="0.75">
            <text x="280" y="540">contact@{b.name.normalize("NFD").toLowerCase().replace(/[^a-z]/g, "")}.ma</text>
            <text x="280" y="562">+212 · · · · · · · ·</text>
          </g>
          <Mark brand={b} x={600} y={410} size={50} fill={bg} ink={light} />
        </g>
      </>
    );
  },
  poster: (b, uid) => {
    const [bg, accent, ink, light] = b.colors;
    return (
      <>
        <defs>{shadow(`s${uid}`)}</defs>
        <rect width="800" height="800" fill="#d9d6cf" />
        <rect y="640" width="800" height="160" fill="#c4c0b7" />
        <g filter={`url(#s${uid})`}>
          <rect x="230" y="90" width="340" height="480" fill={bg} />
          <circle cx="400" cy="250" r="130" fill={accent} />
          <text x="246" y="430" fontFamily={SANS} fontWeight="700" fontSize="62" fill={light} letterSpacing="-4">
            {b.name.split(" ")[0]}
          </text>
          <text x="246" y="490" fontFamily={SANS} fontWeight="700" fontSize="62" fill="none" stroke={light} strokeWidth="1.5" letterSpacing="-4">
            {b.name.split(" ").slice(1).join(" ") || b.mark}
          </text>
          <text x="246" y="548" fontFamily={MONO} fontSize="11" fill={light} fillOpacity="0.7" letterSpacing="3">
            {b.tagline.toUpperCase()}
          </text>
          <Mark brand={b} x={530} y={130} size={44} fill={light} ink={bg} />
        </g>
        <text x="400" y="610" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="#555" letterSpacing="3">
          AFFICHE 60 × 80
        </text>
        <rect x="0" y="0" width="800" height="800" fill={ink} fillOpacity="0" />
      </>
    );
  },
  pack: (b, uid) => {
    const [bg, accent, ink, light] = b.colors;
    return (
      <>
        <defs>{shadow(`s${uid}`)}</defs>
        <rect width="800" height="800" fill={accent} />
        <ellipse cx="400" cy="660" rx="230" ry="26" fill="#000" fillOpacity="0.25" />
        <g filter={`url(#s${uid})`}>
          {/* side face */}
          <path d="M520 210L600 170V610L520 650z" fill={bg} />
          <path d="M520 210L600 170V610L520 650z" fill="#000" fillOpacity="0.35" />
          {/* top */}
          <path d="M200 210L280 170H600L520 210z" fill={bg} />
          <path d="M200 210L280 170H600L520 210z" fill="#fff" fillOpacity="0.12" />
          {/* front */}
          <rect x="200" y="210" width="320" height="440" fill={bg} />
          <rect x="230" y="420" width="260" height="190" fill={light} />
          <Mark brand={b} x={360} y={315} size={120} fill={accent} ink={ink} />
          <text x="360" y="478" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="34" fill={bg} letterSpacing="-1">
            {b.name}
          </text>
          <text x="360" y="508" textAnchor="middle" fontFamily={MONO} fontSize="11" fill={bg} fillOpacity="0.7" letterSpacing="2">
            {b.tagline.toUpperCase()}
          </text>
          <path d="M260 560H460M260 578H420" stroke={bg} strokeOpacity="0.4" strokeWidth="6" />
        </g>
      </>
    );
  },
  social: (b) => {
    const [bg, accent, ink, light] = b.colors;
    const post = (x: number, y: number, v: number) => (
      <g key={v} transform={`translate(${x} ${y})`}>
        <rect width="220" height="275" rx="10" fill={v === 1 ? accent : v === 2 ? light : bg} stroke={light} strokeOpacity="0.12" />
        {v === 0 && (
          <>
            <Mark brand={b} x={110} y={120} size={90} fill={accent} ink={ink} />
            <text x="110" y="220" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="20" fill={light}>{b.name}</text>
          </>
        )}
        {v === 1 && (
          <>
            <text x="20" y="90" fontFamily={SANS} fontWeight="700" fontSize="44" fill={ink} letterSpacing="-2">Nouvelle</text>
            <text x="20" y="138" fontFamily={SANS} fontWeight="700" fontSize="44" fill={ink} letterSpacing="-2">collection</text>
            <rect x="20" y="210" width="110" height="36" rx="18" fill={ink} />
            <text x="75" y="233" textAnchor="middle" fontFamily={MONO} fontSize="11" fill={accent}>DÉCOUVRIR</text>
          </>
        )}
        {v === 2 && (
          <>
            <circle cx="110" cy="120" r="70" fill={bg} />
            <circle cx="150" cy="90" r="26" fill={accent} />
            <text x="20" y="240" fontFamily={MONO} fontSize="12" fill={bg} letterSpacing="2">-20 % CE WEEK END</text>
          </>
        )}
      </g>
    );
    return (
      <>
        <rect width="800" height="800" fill="#141414" />
        <text x="400" y="200" textAnchor="middle" fontFamily={MONO} fontSize="13" fill={light} fillOpacity="0.5" letterSpacing="4">
          @{b.name.toLowerCase().replace(/\s+/g, ".")}
        </text>
        {post(45, 262, 0)}
        {post(290, 262, 1)}
        {post(535, 262, 2)}
      </>
    );
  },
  sign: (b, uid) => {
    const [bg, accent, ink, light] = b.colors;
    return (
      <>
        <defs>{shadow(`s${uid}`)}</defs>
        <rect width="800" height="800" fill="#2b2b2b" />
        <rect x="80" y="300" width="640" height="500" fill="#1c1c1c" />
        {/* awning */}
        <g>
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${100 + i * 75} 380h75l-8 60h-59z`} fill={i % 2 ? light : accent} />
          ))}
        </g>
        {/* sign band */}
        <g filter={`url(#s${uid})`}>
          <rect x="100" y="220" width="600" height="120" fill={bg} />
          <Mark brand={b} x={180} y={280} size={72} fill={accent} ink={ink} />
          <text x="240" y="300" fontFamily={SANS} fontWeight="700" fontSize="54" fill={light} letterSpacing="-2">{b.name}</text>
        </g>
        {/* windows */}
        <rect x="130" y="480" width="240" height="320" fill={accent} fillOpacity="0.12" stroke={light} strokeOpacity="0.2" />
        <rect x="430" y="480" width="240" height="320" fill={accent} fillOpacity="0.12" stroke={light} strokeOpacity="0.2" />
        <text x="250" y="560" textAnchor="middle" fontFamily={MONO} fontSize="13" fill={light} fillOpacity="0.7" letterSpacing="3">OUVERT</text>
        {/* blade sign */}
        <rect x="690" y="140" width="6" height="90" fill={light} fillOpacity="0.4" />
        <Mark brand={b} x={693} y={180} size={60} fill={accent} ink={ink} />
      </>
    );
  },
  photo: (b) => {
    const [, accent, , light] = b.colors;
    const dots = [];
    for (let i = 0; i < 26 * 26; i++) {
      const cx = 15 + (i % 26) * 30;
      const cy = 15 + Math.floor(i / 26) * 30;
      const dx = (cx - 400) / 170, dy = (cy - 330) / 210;
      const head = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      const sh = cy > 560 ? Math.max(0, 1 - Math.abs(cx - 400) / 330) : 0;
      const v = Math.max(head, sh);
      if (v > 0.05) dots.push({ cx, cy, v });
    }
    return (
      <>
        <rect width="800" height="800" fill="#0B0B0B" />
        <rect x="400" width="400" height="800" fill="#1d1d1d" />
        {dots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.cx < 400 ? 4 + d.v * 6 : 3 + d.v * 10} fill={light} fillOpacity={d.cx < 400 ? 0.35 : 0.95} />
        ))}
        <rect x="398" width="4" height="800" fill={accent} />
        <circle cx="400" cy="400" r="26" fill={accent} />
        <path d="M390 392l-8 8 8 8M410 392l8 8-8 8" stroke="#0B0B0B" strokeWidth="3" fill="none" />
        <g fontFamily={MONO} fontSize="13" letterSpacing="3" fill={light}>
          <text x="40" y="760" fillOpacity="0.6">AVANT</text>
          <text x="760" y="760" textAnchor="end">APRÈS</text>
        </g>
      </>
    );
  },
  stationery: (b, uid) => {
    const [bg, accent, ink, light] = b.colors;
    return (
      <>
        <defs>{shadow(`s${uid}`)}</defs>
        <rect width="800" height="800" fill={bg} />
        <g filter={`url(#s${uid})`} transform="rotate(-6 400 400)">
          <rect x="200" y="120" width="330" height="460" fill={light} />
          <Mark brand={b} x={250} y={175} size={50} fill={accent} ink={ink} />
          <text x="285" y="183" fontFamily={SANS} fontWeight="700" fontSize="20" fill={bg}>{b.name}</text>
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x="230" y={250 + i * 26} width={i % 3 === 2 ? 180 : 270} height="7" fill={bg} fillOpacity="0.18" />
          ))}
        </g>
        <g filter={`url(#s${uid})`} transform="rotate(10 400 400)">
          <rect x="420" y="380" width="260" height="170" fill={accent} />
          <Mark brand={b} x={550} y={450} size={70} fill={bg} ink={light} />
          <text x="550" y="525" textAnchor="middle" fontFamily={MONO} fontSize="11" fill={ink} letterSpacing="2">{b.tagline.toUpperCase()}</text>
        </g>
      </>
    );
  },
};

export function BrandArt({ brand, scene, className = "", title }: { brand: Brand; scene: Scene; className?: string; title?: string }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 800 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {scenes[scene](brand, uid.replace(/[^a-zA-Z0-9-]/g, ""))}
    </svg>
  );
}
