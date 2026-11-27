"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Tagline reveal: every word starts muted (30 % opacity) and switches to full
 * colour one by one, in reading order, as it crosses a trigger line.
 */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]", ref.current);
      if (prefersReducedMotion()) {
        gsap.set(words, { opacity: 1 });
        return;
      }
      // One word after another, driven by scroll position (rAF‑throttled by ScrollTrigger).
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 50%", scrub: 0.6 },
      });
      words.forEach((w, i) => tl.to(w, { opacity: 1, duration: 1, ease: "base" }, i * 0.6));
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word className="inline" style={{ opacity: 0.3 }}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
