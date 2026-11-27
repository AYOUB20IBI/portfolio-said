"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { site } from "@/content/site";
import { Portrait } from "@/components/sections/Portrait";
import { Magnetic } from "@/components/ui/Magnetic";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useApp } from "@/components/providers/AppProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const heroSize = { fontSize: "clamp(4rem, 15.6vw, 19rem)" }; // desktop size

function Letters({ word, className = "" }: { word: string; className?: string }) {
  return (
    <span className={`flex overflow-hidden ${className}`} aria-hidden>
      {word.split("").map((c, i) => (
        <span key={i} data-letter className="inline-block will-change-transform" style={{ transform: "translateY(105%)" }}>
          {c}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const { ready } = useApp();
  const root = useRef<HTMLElement>(null);
  const followA = useRef<HTMLDivElement>(null);
  const followB = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  /* Entrance (waits for preloader) + scroll transformations */
  useGSAP(
    () => {
      if (!ready) return;
      const q = gsap.utils.selector(root);
      const reduce = prefersReducedMotion();

      if (reduce) {
        gsap.set(q("[data-letter]"), { y: 0, yPercent: 0, transform: "none" });
        gsap.set(q("[data-fade]"), { opacity: 1, y: 0 });
        gsap.set(q("[data-portrait]"), { clipPath: "inset(0% 0 0 0)" });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "base" } });
      tl.to(q("[data-letter]"), { y: 0, yPercent: 0, duration: 1.4, stagger: 0.045 }, 0.05)
        .fromTo(q("[data-portrait]"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.6, ease: "power4.inOut" }, 0)
        .fromTo(q("[data-portrait-img]"), { scale: 1.25 }, { scale: 1, duration: 2 }, 0)
        .fromTo(q("[data-ring]"), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 1.6 }, 0.3)
        .fromTo(q("[data-fade]"), { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.6);

      // Scroll: type drifts apart, portrait rises, section dims
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(q("[data-back]"), { xPercent: -12, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-front]"), { xPercent: 10, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-portrait]"), { yPercent: -12, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-ring]"), { rotate: 120, scale: 1.3, ease: "none", scrollTrigger: st });
    },
    { scope: root, dependencies: [ready] },
  );

  /* Mouse: decorative followers + portrait parallax */
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const ax = gsap.quickTo(followA.current, "x", { duration: 1.2, ease: "power3" });
    const ay = gsap.quickTo(followA.current, "y", { duration: 1.2, ease: "power3" });
    const bx = gsap.quickTo(followB.current, "x", { duration: 2.2, ease: "power3" });
    const by = gsap.quickTo(followB.current, "y", { duration: 2.2, ease: "power3" });
    const px = gsap.quickTo(portraitRef.current, "x", { duration: 1.4, ease: "power3" });
    const py = gsap.quickTo(portraitRef.current, "y", { duration: 1.4, ease: "power3" });
    const pr = gsap.quickTo(portraitRef.current, "rotationY", { duration: 1.4, ease: "power3" });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ax(e.clientX - r.left);
      ay(e.clientY - r.top);
      bx(e.clientX - r.left);
      by(e.clientY - r.top);
      px(nx * -24);
      py(ny * -14);
      pr(nx * 6);
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  const availability = site.availability.available && (
    <p data-fade className="flex items-center gap-2 caption-4 text-paper">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
      </span>
      {site.availability.label}
    </p>
  );

  /*
   * Layout
   *  • < lg  : stacked editorial layout (name, role, portrait, info) so the face is never covered.
   *  • ≥ lg  : layered composition, SAID behind the portrait and IBIDARNE. in front.
   */
  return (
    <section
      id="accueil"
      ref={root}
      aria-label="Introduction"
      className="relative flex flex-col overflow-hidden bg-ink lg:h-[100svh] lg:min-h-[680px]"
    >
      {/* Swiss grid lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-4 md:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={`border-paper/5 ${i < 11 ? "border-r" : ""} ${i > 3 ? "hidden md:block" : ""}`} />
        ))}
      </div>

      {/* Mouse followers */}
      <div aria-hidden className="pointer-events-none absolute left-0 top-0 z-40 hidden lg:block">
        <div ref={followA} className="absolute -translate-x-1/2 -translate-y-1/2 text-accent" style={{ left: 0, top: 0 }}>
          <svg width="28" height="28" viewBox="0 0 28 28"><path d="M14 0v28M0 14h28" stroke="currentColor" strokeWidth="1.5" /></svg>
        </div>
        <div ref={followB} className="absolute h-3 w-3 bg-accent mix-blend-difference" style={{ left: 40, top: 40 }} />
      </div>

      <h1 className="sr-only">Said Ibidarne, infographiste et graphic designer au Maroc</h1>

      {/* SAID — behind the portrait on desktop */}
      <div data-back className="relative z-10 order-1 px-4 pt-28 md:px-8 md:pt-32 lg:order-none">
        <Letters word="SAID" className="font-bold leading-[0.8] tracking-[-0.055em] text-paper" />
      </div>

      {/* IBIDARNE. — in front of the portrait on desktop */}
      <div data-front className="pointer-events-none relative z-30 order-2 mt-1 px-4 mix-blend-difference md:px-8 lg:order-none lg:mt-auto lg:pb-8">
        <div className="flex justify-end">
          <Letters word="IBIDARNE." className="font-bold leading-[0.8] tracking-[-0.055em] text-paper" />
        </div>
      </div>

      {/* Role + tagline (top right on desktop) */}
      <div className="relative z-40 order-3 mt-6 flex flex-col gap-4 px-4 md:px-8 lg:absolute lg:right-8 lg:top-32 lg:order-none lg:mt-[12vw] lg:max-w-xs lg:items-end lg:px-0 lg:text-right">
        <p data-fade className="eyebrow text-accent">{site.role}</p>
        <p data-fade className="body-6 max-w-sm text-paper/80">« {site.tagline} »</p>
        <div data-fade className="mt-4 hidden text-paper lg:block">
          <RotatingBadge text="SAID IBIDARNE • GRAPHIC DESIGNER • MAROC • " size={132}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent font-bold text-ink">SI</span>
          </RotatingBadge>
        </div>
      </div>

      {/* PORTRAIT */}
      <div
        className="pointer-events-none relative z-20 order-4 mt-8 flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:order-none lg:mt-0"
        style={{ perspective: 1000 }}
      >
        <div ref={portraitRef} className="relative aspect-[4/5] w-[min(86vw,460px)] lg:aspect-auto lg:h-[86svh] lg:w-[600px]">
          {/* lime geometry behind portrait */}
          <div data-ring aria-hidden className="absolute left-1/2 top-[14%] aspect-square w-[80%] -translate-x-1/2 rounded-full border border-accent/60">
            <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 bg-accent" />
            <span className="absolute inset-[12%] rounded-full bg-accent/10" />
          </div>
          <div data-portrait className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(100% 0 0 0)" }}>
            <div data-portrait-img className="absolute inset-0">
              <Portrait priority sizes="(min-width: 1024px) 560px, 86vw" />
            </div>
          </div>
        </div>
      </div>

      {/* Availability + CTA (bottom left on desktop) */}
      <div className="relative z-40 order-5 -mt-10 flex flex-col gap-4 px-4 pb-12 md:px-8 lg:absolute lg:bottom-[calc(13vw+3.5rem)] lg:left-8 lg:order-none lg:mt-0 lg:max-w-sm lg:px-0 lg:pb-0">
        {availability}
        <div data-fade>
          <Magnetic strength={0.4}>
            <TransitionLink
              href="/#projets"
              className="focus-ring group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-paper/20 bg-ink/70 py-2 pl-4 pr-2 text-paper backdrop-blur-md transition-colors duration-300 hover:border-accent active:scale-[0.98]"
            >
              <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
              <span className="relative button-md transition-colors duration-300 group-hover:text-ink">Découvrir mes projets</span>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-accent">
                <ArrowDownRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-rotate-45" aria-hidden />
              </span>
            </TransitionLink>
          </Magnetic>
        </div>
      </div>

      {/* Scroll indicator, vertical on the left edge (desktop) */}
      <div data-fade aria-hidden className="absolute left-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
        <span className="eyebrow [writing-mode:vertical-rl]">Défiler</span>
        <span className="relative block h-14 w-px overflow-hidden bg-paper/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-accent motion-reduce:animate-none" />
        </span>
        <ArrowDown className="h-4 w-4 text-mute" />
      </div>

      <style>{`
        #accueil [data-back] > span, #accueil [data-front] span.flex { font-size: clamp(3rem, 17vw, 12rem); }
        @media (min-width: 1024px) {
          #accueil [data-back] > span, #accueil [data-front] span.flex { font-size: ${heroSize.fontSize}; }
        }
        @keyframes scrollcue { 0% { transform: translateY(-100%); } 100% { transform: translateY(200%); } }
      `}</style>
    </section>
  );
}
