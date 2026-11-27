"use client";

import { useRef } from "react";
import { marqueeWords } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

function Row({ reverse = false, offset = 0 }: { reverse?: boolean; offset?: number }) {
  const words = [...marqueeWords.slice(offset), ...marqueeWords.slice(0, offset)];
  const set = (k: string) => (
    <div className="flex shrink-0 items-center" key={k} aria-hidden={k !== "a"}>
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`display-lg whitespace-nowrap px-6 uppercase ${(i + (reverse ? 1 : 0)) % 2 ? "text-outline" : "text-paper"}`}>
            {w}
          </span>
          <svg viewBox="0 0 40 40" className="h-[4vw] min-h-6 w-[4vw] min-w-6 shrink-0 text-accent" aria-hidden>
            <path d="M20 0l4 16 16 4-16 4-4 16-4-16L0 20l16-4z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div data-row data-reverse={reverse ? "1" : "0"} className="flex w-max will-change-transform">
      {set("a")}
      {set("b")}
    </div>
  );
}

export function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current);
      const tweens = rows.map((row) => {
        const rev = row.dataset.reverse === "1";
        return gsap.fromTo(row, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: 38, ease: "none", repeat: -1 });
      });
      // Scroll velocity speeds the rows up and skews them slightly, then eases back.
      let target = 1;
      let speed = 1;
      let skew = 0;
      let skewTarget = 0;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          target = 1 + Math.min(Math.abs(v) / 350, 5);
          skewTarget = gsap.utils.clamp(-7, 7, v / -300);
        },
      });
      const tick = () => {
        if (!st.isActive) return;
        speed += (target - speed) * 0.12;
        target += (1 - target) * 0.06;
        skew += (skewTarget - skew) * 0.12;
        skewTarget *= 0.88;
        tweens.forEach((t) => t.timeScale(speed));
        gsap.set(rows, { skewX: skew });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Domaines d'expertise" className="relative flex flex-col gap-2 overflow-hidden border-y border-paper/10 bg-ink py-12 md:py-16">
      <p className="sr-only">{marqueeWords.join(", ")}</p>
      <Row />
      <div className="-rotate-2 bg-accent py-2 text-ink">
        <div className="[&_.text-paper]:text-ink [&_.text-outline]:[-webkit-text-stroke-color:var(--color-ink)] [&_svg]:text-ink">
          <Row reverse offset={2} />
        </div>
      </div>
    </section>
  );
}
