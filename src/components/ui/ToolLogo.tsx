/** App logos drawn in SVG, in the style of each software's official icon. */
const adobe: Record<string, { bg: string; fg: string; label: string }> = {
  "Adobe Photoshop": { bg: "#001E36", fg: "#31A8FF", label: "Ps" },
  "Adobe Illustrator": { bg: "#330000", fg: "#FF9A00", label: "Ai" },
  "Adobe InDesign": { bg: "#49021F", fg: "#FF3366", label: "Id" },
};

export function ToolLogo({ name, className }: { name: string; className?: string }) {
  if (name === "Canva") {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <defs>
          <linearGradient id="canva-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#00C4CC" />
            <stop offset="0.55" stopColor="#6A5CF3" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#canva-g)" />
        <text x="32" y="43" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="30" fontWeight="700" fill="#fff">
          C
        </text>
      </svg>
    );
  }

  const a = adobe[name];
  if (!a) return null;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect x="0" y="0" width="64" height="64" rx="12" fill={a.bg} />
      <text x="32" y="42" textAnchor="middle" fontFamily="var(--font-geist), system-ui, sans-serif" fontSize="29" fontWeight="700" fill={a.fg} letterSpacing="-0.5">
        {a.label}
      </text>
    </svg>
  );
}
