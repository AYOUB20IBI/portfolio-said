"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { services } from "@/content/site";
import { getProject } from "@/content/projects";
import { Media } from "@/components/ui/Media";

/* Service index → real visual shown in its preview (none yet for identity, logo and packaging). */
const previewSlug: (string | null)[] = [null, null, null, "ain-saiss", "copy-home", "food-boissons", "match-day"];
const previewSrc = previewSlug.map((s) => (s ? getProject(s)?.images[0]?.src : undefined));
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [hover, setHover] = useState<number | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(
        q("[data-line]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: "base", stagger: 0.08, scrollTrigger: { trigger: q("[data-list]")[0], start: "top 80%", once: true } },
      );
      gsap.fromTo(
        q("[data-row-inner]"),
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, ease: "base", stagger: 0.08, scrollTrigger: { trigger: q("[data-list]")[0], start: "top 80%", once: true } },
      );
    },
    { scope: root },
  );

  /* Floating preview follows the pointer over the list (desktop) */
  useEffect(() => {
    const list = root.current?.querySelector<HTMLElement>("[data-list]");
    const el = preview.current;
    if (!list || !el || !window.matchMedia("(pointer: fine)").matches) return;
    const reduce = prefersReducedMotion();
    const xTo = gsap.quickTo(el, "x", { duration: reduce ? 0.01 : 0.7, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: reduce ? 0.01 : 0.7, ease: "power3" });
    const rTo = gsap.quickTo(el, "rotate", { duration: 0.9, ease: "power3" });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      const r = list.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
      if (!reduce) rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    list.addEventListener("pointermove", move);
    return () => list.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    if (!preview.current) return;
    gsap.to(preview.current, {
      scale: hover === null ? 0 : 1,
      opacity: hover === null ? 0 : 1,
      duration: 0.5,
      ease: "base",
    });
  }, [hover]);

  return (
    <section id="services" ref={root} aria-labelledby="services-title" className="relative bg-ink-2 px-4 py-24 md:px-8 md:py-40">
      <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-9">
          <span className="eyebrow">( 04 ) Services</span>
          <h2 id="services-title" className="display-lg mt-6 uppercase text-paper">
            Ce que je
            <br />
            <span className="text-accent">crée</span> pour vous
          </h2>
        </div>
        <p className="body-3 self-end text-paper/70 md:col-span-3 md:col-start-10">
          Sept disciplines, une même exigence : des visuels clairs, cohérents et prêts à l&apos;usage, du
          premier croquis au fichier final.
        </p>
      </div>

      <div data-list className="relative" onPointerLeave={() => setHover(null)}>
        {/* Hover preview */}
        <div
          ref={preview}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 hidden h-72 w-56 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg md:block"
          style={{ opacity: 0, transform: "scale(0)" }}
        >
          {services.map((s, i) => (
            <div
              key={s.number}
              className="absolute inset-0 transition-opacity duration-300"
              style={{ opacity: hover === i ? 1 : 0 }}
            >
              <Media src={s.image || previewSrc[i]} alt="" art={s.art} className="object-top" sizes="224px" />
            </div>
          ))}
        </div>

        <ul>
          {services.map((s, i) => {
            const isOpen = open === i;
            const id = `service-${s.number}`;
            return (
              <li key={s.number} className="relative" onPointerEnter={() => setHover(i)}>
                <span data-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-paper/15" />
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px origin-left bg-accent transition-transform duration-700 ease-out-expo ${
                    isOpen || hover === i ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="focus-ring group flex w-full items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span data-row-inner className="flex w-full items-center gap-4 md:gap-8">
                      <span
                        className={`display-md w-[2.2em] shrink-0 font-mono tabular-nums transition-colors duration-300 ${
                          isOpen ? "text-accent" : "text-outline group-hover:text-accent"
                        }`}
                      >
                        {s.number}
                      </span>
                      <span className="heading-5 flex-1 text-paper transition-transform duration-500 ease-out-expo group-hover:translate-x-4 md:heading-2">
                        {s.title}
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo md:h-14 md:w-14 ${
                          isOpen ? "rotate-45 border-accent bg-accent text-ink" : "border-paper/20 text-paper group-hover:border-accent"
                        }`}
                      >
                        <Plus className="h-5 w-5" aria-hidden />
                      </span>
                    </span>
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  aria-label={s.title}
                  className="grid transition-[grid-template-rows] duration-700 ease-out-expo"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`grid grid-cols-1 gap-6 pb-10 transition-opacity duration-500 md:grid-cols-12 md:pl-[calc(2.2em+2rem)] ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ fontSize: "clamp(2.25rem, 7vw, 7.5rem)" }}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:hidden">
                        <Media src={s.image || previewSrc[i]} alt="" art={s.art} className="object-top" sizes="100vw" />
                      </div>
                      <p className="body-3 text-paper/80 md:col-span-6 md:text-lg">{s.description}</p>
                      <ul className="flex flex-wrap content-start gap-2 md:col-span-5 md:col-start-8">
                        {s.tags.map((t) => (
                          <li key={t} className="rounded-full border border-paper/15 px-3 py-1 caption-4 text-paper/80">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <span aria-hidden className="block h-px bg-paper/15" />
      </div>
    </section>
  );
}
