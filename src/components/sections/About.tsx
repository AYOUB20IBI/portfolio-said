"use client";

import { useRef } from "react";
import { MapPin, PenTool, Sparkles } from "lucide-react";
import { site, tools } from "@/content/site";
import { ToolLogo } from "@/components/ui/ToolLogo";
import { Portrait } from "@/components/sections/Portrait";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { WordReveal } from "@/components/ui/WordReveal";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const ABOUT =
  "Je suis Said Ibidarne, infographiste passionné par la création visuelle. Mon objectif est de donner vie aux idées à travers des designs créatifs, modernes et adaptés aux besoins de chaque projet.";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(
        q("[data-photo]"),
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 1.6, ease: "power4.inOut", scrollTrigger: { trigger: q("[data-photo]")[0], start: "top 80%", once: true } },
      );
      gsap.to(q("[data-photo-inner]"), {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(q("[data-float]"), {
        yPercent: -60,
        rotate: 25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        q("[data-tool]"),
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "base", scrollTrigger: { trigger: q("[data-tools]")[0], start: "top 85%", once: true } },
      );
    },
    { scope: root },
  );

  return (
    <section id="a-propos" ref={root} aria-labelledby="about-title" className="relative overflow-hidden bg-ink px-4 py-24 md:px-8 md:py-40">
      <div className="mb-16 flex items-center justify-between">
        <span className="eyebrow">( 03 ) À propos</span>
        <span className="eyebrow hidden md:block">Infographiste · {site.location}</span>
      </div>

      <SplitReveal
        as="h2"
        text={"CRÉER. IMAGINER.\nMARQUER LES ESPRITS."}
        className="display-lg mb-20 text-paper md:mb-32"
        stagger={0.08}
      />
      <span id="about-title" className="sr-only">Créer. Imaginer. Marquer les esprits.</span>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
        {/* Photo, editorial frame */}
        <div className="relative md:col-span-5">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full border border-accent/50 md:-left-8 md:-top-8" />
          <div data-photo className="relative aspect-[4/5] overflow-hidden bg-ink-2">
            <div data-photo-inner className="absolute inset-0 scale-110">
              <Portrait sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <span className="absolute bottom-3 left-3 caption-4 text-paper/70">Fig. 01, portrait</span>
          </div>
          <div aria-hidden data-float className="absolute -bottom-10 -right-6 flex h-24 w-24 items-center justify-center rounded-full bg-accent text-ink md:-right-10 md:h-32 md:w-32">
            <Sparkles className="h-8 w-8" />
          </div>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-between gap-16 md:col-span-6 md:col-start-7">
          <WordReveal text={ABOUT} className="heading-3 text-paper md:heading-2" />

          <dl className="grid grid-cols-2 gap-6 border-t border-paper/10 pt-8">
            <div className="flex flex-col gap-2">
              <dt className="flex items-center gap-2 eyebrow"><MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />Basé au</dt>
              <dd className="title-1 text-paper">{site.location}</dd>
            </div>
            <div className="flex flex-col gap-2">
              <dt className="flex items-center gap-2 eyebrow"><PenTool className="h-3.5 w-3.5 text-accent" aria-hidden />Métier</dt>
              <dd className="title-1 text-paper">{site.role}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Tools */}
      <div data-tools className="mt-32">
        <div className="mb-8 flex items-end justify-between gap-6">
          <h3 className="heading-4 text-paper">Logiciels &amp; outils</h3>
          <span className="eyebrow">{String(tools.length).padStart(2, "0")} outils</span>
        </div>
        <ul className="grid grid-cols-2 gap-px bg-paper/10 md:grid-cols-4">
          {tools.map((t) => (
            <li key={t.name} data-tool className="group relative overflow-hidden bg-ink p-6 md:p-8">
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                style={{ background: t.color, opacity: 0.12 }}
              />
              <div className="relative flex flex-col gap-10">
                <span
                  aria-hidden
                  className="block h-14 w-14 transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110 md:h-16 md:w-16"
                  style={{ filter: `drop-shadow(0 8px 24px ${t.color}33)` }}
                >
                  <ToolLogo name={t.name} className="h-full w-full" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="title-2 text-paper">{t.name}</span>
                  <span className="caption-5 text-mute">{t.description}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
