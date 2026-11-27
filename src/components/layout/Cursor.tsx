"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Custom cursor (fine pointers only, disabled under reduced motion).
 *  • any link / button          → ring grows and turns lime
 *  • data-cursor="Voir le projet" → lime disc with that label
 *  • data-cursor="drag"         → "Glisser" disc
 *  • data-cursor="none"         → hides the custom cursor
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const d = dot.current!;
    const r = ring.current!;
    const b = bubble.current!;
    gsap.set([d, r, b], { xPercent: -50, yPercent: -50, x: -200, y: -200 });
    gsap.set(b, { scale: 0 });

    const q = (el: HTMLElement, dur: number) => ({
      x: gsap.quickTo(el, "x", { duration: dur, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: dur, ease: "power3" }),
    });
    const qd = q(d, 0.1);
    const qr = q(r, 0.5);
    const qb = q(b, 0.35);

    const move = (e: PointerEvent) => {
      qd.x(e.clientX); qd.y(e.clientY);
      qr.x(e.clientX); qr.y(e.clientY);
      qb.x(e.clientX); qb.y(e.clientY);
    };

    let current: string | null = null;
    let ringScale = 1;
    const apply = (value: string | null) => {
      if (value === current) return;
      current = value;
      const labelled = value && value !== "hover" && value !== "none";
      if (labelled) setLabel(value === "drag" ? "Glisser" : value);
      gsap.to(b, { scale: labelled ? 1 : 0, duration: 0.5, ease: "base" });
      ringScale = value === "hover" ? 1.7 : 1;
      gsap.to(r, {
        scale: labelled ? 0 : ringScale,
        borderColor: value === "hover" ? "#C8FF00" : "rgba(245,245,240,0.45)",
        opacity: value === "none" ? 0 : 1,
        duration: 0.5,
        ease: "base",
      });
      gsap.to(d, { opacity: labelled || value === "none" ? 0 : 1, duration: 0.25 });
    };

    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, input, textarea, select, label, [role='button']",
      );
      apply(t ? t.dataset.cursor ?? "hover" : null);
    };
    const down = () => gsap.to(r, { scale: ringScale * 0.75, duration: 0.2 });
    const up = () => gsap.to(r, { scale: current && current !== "hover" ? 0 : ringScale, duration: 0.3 });
    const hide = () => gsap.to([d, r, b], { autoAlpha: 0, duration: 0.3 });
    const show = () => gsap.to([d, r, b], { autoAlpha: 1, duration: 0.3 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", hide);
    document.documentElement.addEventListener("pointerenter", show);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.removeEventListener("pointerenter", show);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[130]">
      <div
        ref={bubble}
        className="fixed left-0 top-0 flex h-28 w-28 items-center justify-center rounded-full bg-accent p-3 text-center"
      >
        <span className="caption-3 uppercase leading-tight tracking-wider text-ink">{label}</span>
      </div>
      <div ref={ring} className="fixed left-0 top-0 h-8 w-8 rounded-full border" />
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent" />
    </div>
  );
}
