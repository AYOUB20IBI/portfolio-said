"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { Media } from "@/components/ui/Media";
import { Tilt } from "@/components/ui/Tilt";
import { RollText } from "@/components/ui/RollText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { gsap, useGSAP } from "@/lib/gsap";

/* Asymmetric rhythm: width, aspect ratio and vertical offset per card */
// On desktop the image height drives the width (aspect ratio), so cards always fit the pinned viewport.
const layout = [
  { h: "lg:h-[60vh]", aspect: "aspect-[4/5]", offset: "lg:mt-0", col: "md:col-span-7" },
  { h: "lg:h-[44vh]", aspect: "aspect-[3/4]", offset: "lg:mt-[16vh]", col: "md:col-span-5 md:mt-40" },
  { h: "lg:h-[52vh]", aspect: "aspect-[16/11]", offset: "lg:mt-[4vh]", col: "md:col-span-8 md:col-start-3" },
  { h: "lg:h-[40vh]", aspect: "aspect-[4/5]", offset: "lg:mt-[20vh]", col: "md:col-span-5" },
  { h: "lg:h-[58vh]", aspect: "aspect-square", offset: "lg:mt-[2vh]", col: "md:col-span-7 md:mt-24" },
  { h: "lg:h-[46vh]", aspect: "aspect-[3/4]", offset: "lg:mt-[14vh]", col: "md:col-span-6" },
  { h: "lg:h-[50vh]", aspect: "aspect-[5/4]", offset: "lg:mt-[6vh]", col: "md:col-span-6 md:mt-32" },
  { h: "lg:h-[42vh]", aspect: "aspect-[4/5]", offset: "lg:mt-[18vh]", col: "md:col-span-8 md:col-start-5" },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const l = layout[index % layout.length];
  const n = String(index + 1).padStart(2, "0");
  return (
    <article data-card className={`group relative shrink-0 lg:w-min ${l.offset} ${l.col}`}>
      <TransitionLink
        href={`/projets/${project.slug}`}
        data-cursor="Voir le projet"
        className="focus-ring block rounded-sm"
        aria-label={`${project.title}, ${project.category}. Voir le projet`}
      >
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <span className="flex items-baseline gap-2 font-mono text-accent">
            <span className="overflow-hidden text-4xl font-semibold leading-none tracking-tighter">
              <RollText>{n}</RollText>
            </span>
            <span className="caption-5 text-mute">/ {String(projects.length).padStart(2, "0")}</span>
          </span>
          <span className="eyebrow">{project.year ?? "En cours"}</span>
        </div>

        <Tilt max={4}>
          <div data-img className={`relative w-full overflow-hidden bg-ink-2 lg:w-auto ${l.h} ${l.aspect}`} style={{ clipPath: "inset(0 0 0 0)" }}>
            <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110">
              <Media src={project.cover} alt={`Visuel du projet ${project.title}`} art={project.art} brand={project.brand} scene={project.coverScene} sizes="(min-width: 1024px) 44vw, (min-width: 768px) 60vw, 100vw" />
            </div>
            <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 caption-4 text-paper backdrop-blur-md">
              {project.category}
            </span>
            {(project.placeholder || project.client === "Projet conceptuel") && (
              <span className="absolute bottom-3 right-3 rounded-full border border-accent/60 bg-ink/70 px-3 py-1 caption-5 text-accent backdrop-blur-md">
                {project.placeholder ? "Emplacement à remplir" : "Concept"}
              </span>
            )}
          </div>
        </Tilt>

        <div className="mt-4 flex items-start justify-between gap-4">
          <h3 className="heading-5 text-paper transition-colors duration-300 group-hover:text-accent">{project.title}</h3>
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper/20 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { desktop: "(min-width: 1024px)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean };
          const q = gsap.utils.selector(root);

          // Title: scroll‑based typography transformation
          if (!reduce) {
            gsap.fromTo(
              q("[data-title-a]"),
              { xPercent: -8 },
              { xPercent: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true } },
            );
            gsap.fromTo(
              q("[data-title-b]"),
              { xPercent: 10 },
              { xPercent: -4, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true } },
            );
          }

          if (desktop && !reduce && track.current) {
            const el = track.current;
            const distance = () => el.scrollWidth - window.innerWidth;
            const horizontal = gsap.to(el, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: q("[data-pin]")[0],
                start: "top top",
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.8,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            });
            // Image masking reveal as each card enters the viewport horizontally
            gsap.utils.toArray<HTMLElement>(q("[data-img]")).forEach((img, i) => {
              // Cards visible before the pin starts reveal on vertical scroll; the rest as they slide in.
              const inView = img.getBoundingClientRect().left < window.innerWidth;
              gsap.fromTo(
                img,
                { clipPath: "inset(0 100% 0 0)" },
                {
                  clipPath: "inset(0 0% 0 0)",
                  ease: "base",
                  duration: 1.2,
                  delay: inView ? i * 0.12 : 0,
                  scrollTrigger: inView
                    ? { trigger: q("[data-pin]")[0], start: "top 70%", once: true }
                    : { trigger: img, containerAnimation: horizontal, start: "left 95%", toggleActions: "play none none none" },
                },
              );
            });
          } else if (!reduce) {
            gsap.utils.toArray<HTMLElement>(q("[data-img]")).forEach((img) => {
              gsap.fromTo(
                img,
                { clipPath: "inset(100% 0 0 0)" },
                { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "base", scrollTrigger: { trigger: img, start: "top 90%", once: true } },
              );
            });
          }
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="projets" ref={root} aria-labelledby="projets-title" className="relative bg-ink py-24 lg:py-0">
      <div className="overflow-hidden px-4 md:px-8 lg:pt-32">
        <div className="mb-8 flex items-center justify-between">
          <span className="eyebrow">( 02 ) Travaux</span>
          <span className="eyebrow">{projects.length} catégories</span>
        </div>
        <h2 id="projets-title" className="display-lg uppercase">
          <span data-title-a className="block text-paper">Projets</span>
          <span data-title-b className="block text-right text-outline-accent">Sélectionnés</span>
        </h2>
      </div>

      <div data-pin className="relative lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <div
          ref={track}
          className="grid grid-cols-1 gap-16 px-4 pt-16 md:grid-cols-12 md:gap-x-8 md:px-8 lg:flex lg:w-max lg:items-start lg:gap-[6vw] lg:pt-0 lg:pl-[8vw] lg:pr-[12vw]"
        >
          <div className="hidden w-[22vw] shrink-0 self-center lg:block">
            <p className="body-3 text-paper/70">
              Une sélection organisée par discipline. Chaque projet présente le concept, l&apos;identité, les
              mockups, la typographie, la palette et le résultat final.
            </p>
            <p className="mt-6 eyebrow text-accent">Faites défiler →</p>
          </div>
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
