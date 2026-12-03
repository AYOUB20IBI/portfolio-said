"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { galleryGroups, galleryItems, type GalleryGroup } from "@/content/projects";
import { Lightbox } from "@/components/project/Lightbox";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Filter = "Tout" | GalleryGroup;
const filters: Filter[] = ["Tout", ...galleryGroups];
const countOf = (f: Filter) => (f === "Tout" ? galleryItems.length : galleryItems.filter((g) => g.group === f).length);

export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);
  const changed = useRef(false);
  const [filter, setFilter] = useState<Filter>("Tout");
  const [viewer, setViewer] = useState<number | null>(null);

  const items = useMemo(() => (filter === "Tout" ? galleryItems : galleryItems.filter((g) => g.group === filter)), [filter]);

  /* Sliding pill under the active tab */
  const placePill = useCallback((instant = false) => {
    const el = tabs.current?.querySelector<HTMLElement>("[aria-pressed='true']");
    if (!el || !pill.current) return;
    gsap.to(pill.current, { x: el.offsetLeft, width: el.offsetWidth, duration: instant || prefersReducedMotion() ? 0 : 0.6, ease: "base" });
  }, []);

  useLayoutEffect(() => {
    placePill(!changed.current);
    const onResize = () => placePill(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [filter, placePill]);

  /* First reveal on scroll */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(q("[data-title] > span"), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.08, ease: "base", scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      gsap.set(q("[data-g]"), { opacity: 0, y: 60, scale: 0.94 });
      ScrollTrigger.batch(q("[data-g]"), {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.08, ease: "base", overwrite: true }),
      });
    },
    { scope: root },
  );

  /* Entrance after a filter change, and the count rolling to its new value */
  useLayoutEffect(() => {
    if (!changed.current) return;
    const q = gsap.utils.selector(root);
    const reduce = prefersReducedMotion();
    const els = q("[data-g]");
    if (reduce) gsap.set(els, { opacity: 1, y: 0, scale: 1 });
    else gsap.fromTo(els, { opacity: 0, y: 48, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: { each: 0.035, from: "start" }, ease: "base", onComplete: () => { busy.current = false; } });
    if (reduce) busy.current = false;
    if (counter.current) {
      const o = { v: Number(counter.current.textContent) || 0 };
      gsap.to(o, { v: items.length, duration: reduce ? 0 : 0.8, ease: "base", onUpdate: () => { if (counter.current) counter.current.textContent = String(Math.round(o.v)).padStart(2, "0"); } });
    }
    ScrollTrigger.refresh();
  }, [items]);

  const choose = (f: Filter) => {
    if (f === filter || busy.current) return;
    changed.current = true;
    busy.current = true;
    const els = gsap.utils.selector(root)("[data-g]");
    if (prefersReducedMotion()) {
      setFilter(f);
      return;
    }
    gsap.to(els, { opacity: 0, y: -24, scale: 0.96, duration: 0.35, stagger: 0.008, ease: "power2.in", overwrite: true, onComplete: () => setFilter(f) });
    // Keep the top of the grid in view when the list gets shorter
    const top = root.current?.querySelector<HTMLElement>("[data-grid]")?.getBoundingClientRect().top ?? 0;
    if (top < 0) root.current?.querySelector("[data-filters]")?.scrollIntoView({ block: "start" });
  };

  return (
    <section id="projets" ref={root} aria-labelledby="galerie-title" className="relative border-t border-paper/10 bg-ink px-4 py-24 md:px-8 md:py-40">
      <div className="mb-12 flex items-center justify-between md:mb-16">
        <span className="eyebrow">( 02 ) Projets</span>
        <span className="eyebrow">Tous les visuels, en entier</span>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
        <h2 id="galerie-title" data-title className="display-lg uppercase md:col-span-8">
          <span className="block overflow-hidden pt-[0.16em]">
            <span className="block text-paper">Tous les</span>
          </span>
          <span className="block overflow-hidden pt-[0.16em]">
            <span className="flex items-start gap-3 md:gap-6">
              <span className="text-outline-accent">travaux</span>
              <span className="mt-[0.2em] font-mono text-[0.32em] leading-none text-accent" aria-label={`${items.length} visuels`}>
                (<span ref={counter}>{String(items.length).padStart(2, "0")}</span>)
              </span>
            </span>
          </span>
        </h2>
        <p className="body-3 text-paper/70 md:col-span-4 md:text-lg">
          Posts pour les réseaux sociaux, flyers, menus et habillage : filtrez par catégorie et cliquez sur un visuel pour
          le voir en grand.
        </p>
      </div>

      {/* Filters */}
      <div data-filters className="sticky top-20 z-30 -mx-4 mt-12 scroll-mt-24 px-4 py-3 md:static md:mx-0 md:mt-16 md:px-0 md:py-0">
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div ref={tabs} role="group" aria-label="Filtrer par catégorie" className="relative inline-flex min-w-max gap-1 rounded-full border border-paper/15 bg-ink/80 p-1 backdrop-blur-md">
            <span ref={pill} aria-hidden className="absolute left-0 top-1 bottom-1 w-0 rounded-full bg-accent" />
            {filters.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(f)}
                  className={`focus-ring relative z-10 flex items-center gap-2 rounded-full px-4 py-2 button-sm transition-colors duration-300 active:scale-[0.98] ${
                    active ? "text-ink" : "text-paper/70 hover:text-paper"
                  }`}
                >
                  {f}
                  <span className={`font-mono text-xs ${active ? "text-ink/60" : "text-mute"}`}>{String(countOf(f)).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Masonry: every visual at its natural ratio */}
      <ul data-grid aria-live="polite" className="mt-8 columns-1 gap-4 sm:columns-2 md:mt-12 md:columns-3 xl:columns-4">
        {items.map((it, i) => (
          <li key={it.src} data-g className="mb-8 break-inside-avoid sm:mb-4">
            <button
              type="button"
              data-cursor="Agrandir"
              onClick={() => setViewer(i)}
              aria-label={`Agrandir : ${it.project}, visuel ${it.n}`}
              className="focus-ring group relative block w-full overflow-hidden rounded-lg bg-ink-2"
            >
              <Image
                src={it.src}
                alt={`${it.project}, visuel ${it.n}`}
                width={it.w}
                height={it.h}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 rounded-lg ring-1 ring-inset ring-paper/10 transition-colors duration-300 group-hover:ring-accent" />
              <span className="absolute inset-x-2 bottom-2 hidden translate-y-[calc(100%+0.5rem)] items-center justify-between gap-3 rounded-md bg-ink/80 p-3 text-left backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:translate-y-0 group-focus-visible:translate-y-0 md:flex">
                <span className="flex min-w-0 flex-col">
                  <span className="truncate title-4 text-paper">{it.project}</span>
                  <span className="truncate caption-5 text-accent">{it.group}</span>
                </span>
                <Expand className="h-4 w-4 shrink-0 text-paper" aria-hidden />
              </span>
            </button>
            {/* Caption under each visual on small screens (no hover there) */}
            <p className="mt-3 flex items-baseline justify-between gap-3 sm:hidden">
              <span className="truncate title-3 text-paper">{it.project}</span>
              <span className="shrink-0 caption-4 text-accent">{it.group}</span>
            </p>
          </li>
        ))}
      </ul>

      {viewer !== null && (
        <Lightbox
          images={items}
          index={viewer}
          title="Galerie"
          captions={items.map((it) => `${it.project} · ${it.group}`)}
          links={items.map((it) => `/projets/${it.slug}`)}
          onChange={setViewer}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  );
}
