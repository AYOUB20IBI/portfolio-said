"use client";

import { useRef, useState } from "react";
import { Monogram } from "@/components/ui/Monogram";
import { useApp } from "@/components/providers/AppProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const LABEL = "SAID IBIDARNE — CREATIVE PORTFOLIO";

export function Preloader() {
  const { setReady, lockScroll } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const finish = () => {
        lockScroll(false);
        setReady(true);
        setDone(true);
      };

      if (prefersReducedMotion()) {
        gsap.to(el, { autoAlpha: 0, duration: 0.4, delay: 0.2, onComplete: finish });
        return;
      }

      lockScroll(true);
      let seen = false;
      try {
        seen = sessionStorage.getItem("si-loaded") === "1";
        sessionStorage.setItem("si-loaded", "1");
      } catch {}
      const speed = seen ? 0.55 : 1;

      const paths = el.querySelectorAll<SVGGeometryElement>("[data-draw]");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const counter = { v: 0 };
      const num = el.querySelector<HTMLElement>("[data-count]");
      const bar = el.querySelector<HTMLElement>("[data-bar]");
      const chars = el.querySelectorAll("[data-char]");

      const tl = gsap.timeline({ defaults: { ease: "base" }, onComplete: finish });
      tl.timeScale(1 / speed);

      tl.to(chars, { yPercent: 0, opacity: 1, stagger: 0.018, duration: 0.7 }, 0)
        .to(paths, { strokeDashoffset: 0, duration: 1.2, stagger: 0.12, ease: "power2.inOut" }, 0.05)
        .from(el.querySelector("[data-accent]"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5 }, 1.1)
        .to(
          counter,
          {
            v: 100,
            duration: 1.7,
            ease: "power2.inOut",
            onUpdate: () => {
              const v = Math.round(counter.v);
              if (num) num.textContent = String(v).padStart(3, "0");
              if (bar) bar.style.transform = `scaleX(${counter.v / 100})`;
            },
          },
          0,
        )
        .to(el.querySelector("[data-mono]"), { scale: 0.85, opacity: 0, duration: 0.5, ease: "power2.in" }, 1.85)
        .to(chars, { yPercent: -110, stagger: 0.01, duration: 0.45, ease: "power2.in" }, 1.8)
        .to(el.querySelector("[data-panel]"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 2.1)
        .to(el.querySelector("[data-lime]"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 2.22);
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[110]" role="status" aria-live="polite" aria-label="Chargement du portfolio">
      <div data-lime className="absolute inset-0 bg-accent" />
      <div data-panel className="absolute inset-0 flex flex-col bg-ink">
        <div className="flex items-center justify-between p-6 md:p-10">
          <span className="eyebrow">Maroc</span>
          <span className="eyebrow">Portfolio {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-8">
          <div data-mono className="text-paper">
            <Monogram className="h-24 w-24 md:h-32 md:w-32" />
          </div>
          <p className="flex flex-wrap justify-center overflow-hidden px-6 font-mono text-xs font-medium tracking-[0.3em] text-paper md:text-sm">
            {LABEL.split("").map((c, i) => (
              <span key={i} data-char className="inline-block" style={{ whiteSpace: "pre", opacity: 0, transform: "translateY(100%)" }}>
                {c}
              </span>
            ))}
          </p>
        </div>

        <div className="flex items-end justify-between gap-6 p-6 md:p-10">
          <div className="h-px flex-1 self-center bg-ink-2">
            <div data-bar className="h-px origin-left scale-x-0 bg-accent" />
          </div>
          <div className="flex items-start font-semibold leading-none tracking-tighter tabular-nums text-paper">
            <span data-count className="display-md">000</span>
            <span className="mt-2 text-2xl text-accent">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
