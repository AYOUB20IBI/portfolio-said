"use client";

import { useRef, useState } from "react";
import { useApp } from "@/components/providers/AppProvider";
import { contact, site } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** "PORTFOLIO": the two marked O's become lime rings crossed by a vertical line. */
const WORD: { c: string; ring?: "up" | "down" }[] = [
  { c: "P" },
  { c: "O", ring: "up" },
  { c: "R" },
  { c: "T" },
  { c: "F" },
  { c: "O", ring: "down" },
  { c: "L" },
  { c: "I" },
  { c: "O" },
];

const insta = contact.instagram ? `@${contact.instagram.replace(/\/$/, "").split("/").pop()}` : "";

export function Preloader() {
  const { setReady, lockScroll } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);

      const finish = () => {
        lockScroll(false);
        setReady(true);
        setDone(true);
      };

      if (prefersReducedMotion()) {
        gsap.set(q("[data-in]"), { opacity: 1, yPercent: 0, y: 0, scale: 1 });
        gsap.set(q("[data-line]"), { scaleY: 1 });
        gsap.to(el, { autoAlpha: 0, duration: 0.4, delay: 0.8, onComplete: finish });
        return;
      }

      lockScroll(true);
      let seen = false;
      try {
        seen = sessionStorage.getItem("si-loaded") === "1";
        sessionStorage.setItem("si-loaded", "1");
      } catch {}

      const counter = { v: 0 };
      const num = q("[data-count]")[0] as HTMLElement | undefined;

      const tl = gsap.timeline({ defaults: { ease: "base" }, onComplete: finish });
      tl.timeScale(seen ? 1.8 : 1);

      tl
        // Letters rise one by one, rings spin into place
        .fromTo(q("[data-letter]"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, 0.1)
        .fromTo(q("[data-ring]"), { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.9, stagger: 0.15, ease: "back.out(1.6)" }, 0.35)
        // The lime lines shoot in: one from the top, one to the bottom
        .fromTo(q("[data-line='up']"), { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: "power3.inOut" }, 0.75)
        .fromTo(q("[data-line='down']"), { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: "power3.inOut" }, 0.9)
        // Supporting text
        .fromTo(q("[data-sub]"), { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, 1.05)
        .fromTo(q("[data-badge]"), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.7, ease: "back.out(2)" }, 1.15)
        .fromTo(q("[data-side]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.25)
        .to(
          counter,
          {
            v: 100,
            duration: 2.1,
            ease: "power2.inOut",
            onUpdate: () => {
              if (num) num.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0,
        )
        // Small breathing pulse on the rings before leaving
        .to(q("[data-ring]"), { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.inOut" }, 2.05)
        // Exit: everything slides away, lines retract, panels lift
        .to(q("[data-letter]"), { yPercent: -110, duration: 0.5, stagger: 0.03, ease: "power2.in" }, 2.6)
        .to(q("[data-sub]"), { yPercent: -110, duration: 0.45, ease: "power2.in" }, 2.6)
        .to(q("[data-side], [data-badge]"), { opacity: 0, duration: 0.3 }, 2.6)
        .to(q("[data-line='up']"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.5, ease: "power2.in" }, 2.65)
        .to(q("[data-line='down']"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "power2.in" }, 2.65)
        .to(q("[data-panel]"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 3.0)
        .to(q("[data-lime]"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 3.12);
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[110]" role="status" aria-live="polite" aria-label="Chargement du portfolio">
      <div data-lime className="absolute inset-0 bg-accent" />
      <div data-panel className="absolute inset-0 flex flex-col overflow-hidden bg-ink">
        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between p-6 md:p-10">
          <span data-side className="eyebrow invisible md:visible">{site.name}</span>
          <span data-side className="eyebrow">{site.location}</span>
        </div>

        {/* Centre piece */}
        <div className="flex flex-1 items-center justify-center px-4">
          <div className="relative">
            <h2
              aria-label="Portfolio"
              className="relative flex items-center font-semibold uppercase leading-none tracking-[-0.04em] text-paper"
              style={{ fontSize: "clamp(3rem, 15vw, 12.5rem)" }}
            >
              {WORD.map((l, i) => (
                <span key={i} aria-hidden className={`relative inline-block ${l.ring ? "" : "overflow-hidden"} py-[0.04em]`}>
                  {l.ring ? (
                    <span className="relative mx-[0.03em] inline-flex h-[0.74em] w-[0.74em] items-center justify-center">
                      {/* vertical lime line: from the top edge into the ring, or from the ring to the bottom edge */}
                      <span
                        data-line={l.ring}
                        className={`absolute left-1/2 w-[0.13em] -translate-x-1/2 bg-accent ${
                          l.ring === "up" ? "bottom-1/2 h-[100vh] origin-top" : "top-1/2 h-[100vh] origin-bottom"
                        }`}
                        style={{ transformOrigin: l.ring === "up" ? "50% 0%" : "50% 100%" }}
                      />
                      <span data-ring className="relative block h-full w-full rounded-full border-[0.13em] border-accent bg-ink" />
                    </span>
                  ) : (
                    <span data-letter className="inline-block">
                      {l.c}
                    </span>
                  )}
                </span>
              ))}

              {/* Year badge */}
              <span
                data-badge
                className="absolute -right-[0.1em] top-[-0.35em] flex h-[0.42em] w-[0.42em] items-center justify-center rounded-full border-[0.03em] border-accent bg-ink font-mono font-semibold tracking-normal text-accent md:-right-[0.5em] md:top-[0.12em]"
              >
                <span className="text-[0.11em] leading-none">{new Date().getFullYear()}</span>
              </span>
            </h2>

            {/* Subtitle row */}
            <div className="mt-3 flex items-start justify-between gap-6 md:mt-5">
              <span className="block overflow-hidden">
                <span data-sub className="block font-medium tracking-tight text-accent" style={{ fontSize: "clamp(1.125rem, 4.2vw, 3.75rem)", lineHeight: 1.1 }}>
                  Graphic Designer
                </span>
              </span>
              <p className="hidden max-w-[16rem] pt-2 text-right font-mono text-xs uppercase leading-4 tracking-widest text-paper md:block">
                <span data-side className="block text-accent">Infographiste</span>
                <span data-side className="block">Sélection de travaux</span>
                <span data-side className="block text-mute">Print · Social media · Menus</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 flex items-end justify-between gap-6 p-6 md:p-10">
          <div data-side className="flex items-start font-semibold leading-none tracking-tighter tabular-nums text-paper">
            <span data-count className="text-3xl md:text-5xl">000</span>
            <span className="mt-1 text-base text-accent md:text-xl">%</span>
          </div>
          <div className="text-right">
            <span data-side className="block title-4 uppercase tracking-widest text-paper">{site.name}</span>
            {insta && <span data-side className="block caption-4 text-mute">{insta}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
