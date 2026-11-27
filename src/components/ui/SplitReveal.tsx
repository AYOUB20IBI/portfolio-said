"use client";

import { createElement, useRef, type ElementType } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Splits text into masked words and reveals them when scrolled into view.
 * Lines are separated with "\n" so line breaks stay meaningful.
 */
export function SplitReveal({
  text,
  as = "p",
  className = "",
  delay = 0,
  stagger = 0.05,
  start = "top 85%",
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll("[data-w]");
      if (!words?.length) return;
      if (prefersReducedMotion()) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        return;
      }
      gsap.set(words, { yPercent: 110 });
      ScrollTrigger.create({
        trigger: ref.current,
        start,
        once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.1, stagger, delay, ease: "base" }),
      });
    },
    { scope: ref },
  );

  const lines = text.split("\n");
  return createElement(
    as,
    { ref, className, "aria-label": text.replace(/\n/g, " ") },
    lines.map((line, li) => (
      <span key={li} className="block" aria-hidden>
        {line.split(" ").map((w, wi) => (
          <span key={wi} className="word-mask">
            <span data-w className="inline-block will-change-transform">
              {w}
              {wi < line.split(" ").length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </span>
    )),
  );
}
