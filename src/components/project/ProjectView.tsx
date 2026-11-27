"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Copy, Check, Info } from "lucide-react";
import type { Project } from "@/content/projects";
import { Media } from "@/components/ui/Media";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { BrandArt } from "@/components/ui/BrandArt";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Tilt } from "@/components/ui/Tilt";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useApp } from "@/components/providers/AppProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section data-reveal className="grid grid-cols-1 gap-8 border-t border-paper/10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
      <div className="flex items-baseline gap-4 md:col-span-4">
        <span className="font-mono text-sm text-accent">{n}</span>
        <h2 className="heading-4 text-paper">{title}</h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

function Text({ value }: { value: string }) {
  const todo = value.startsWith("À compléter");
  return <p className={`heading-6 max-w-3xl font-normal md:heading-5 md:font-normal ${todo ? "text-mute" : "text-paper/90"}`}>{value}</p>;
}

export function ProjectView({ project, index, total, next }: { project: Project; index: number; total: number; next: Project }) {
  const root = useRef<HTMLDivElement>(null);
  const { ready } = useApp();
  const [copied, setCopied] = useState<string | null>(null);
  const n = String(index + 1).padStart(2, "0");

  useGSAP(
    () => {
      if (!ready) return;
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) {
        gsap.set(q("[data-cover]"), { clipPath: "inset(0 0 0% 0)" });
        return;
      }
      gsap.fromTo(q("[data-meta]"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, delay: 0.3, ease: "base" });
      gsap.fromTo(q("[data-cover]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.6, delay: 0.2, ease: "power4.inOut" });
      gsap.fromTo(q("[data-cover-inner]"), { scale: 1.3 }, { scale: 1, duration: 2, delay: 0.2, ease: "base" });
      gsap.to(q("[data-cover-inner]"), { yPercent: 12, ease: "none", scrollTrigger: { trigger: q("[data-cover]")[0], start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(q("[data-reveal]")).forEach((el) =>
        gsap.fromTo(el, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "base", scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
      );
      gsap.utils.toArray<HTMLElement>(q("[data-mock]")).forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
      );
    },
    { scope: root, dependencies: [ready] },
  );

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  const meta = [
    { k: "Catégorie", v: project.category },
    { k: "Client", v: project.client ?? "À compléter" },
    { k: "Année", v: project.year ?? "À compléter" },
    { k: "Rôle", v: "Design graphique" },
  ];

  return (
    <article ref={root} className="bg-ink">
      <header className="px-4 pt-32 md:px-8 md:pt-40">
        <div data-meta className="mb-10 flex items-center justify-between gap-4">
          <TransitionLink href="/#projets" className="focus-ring group inline-flex items-center gap-2 rounded-lg py-2 text-paper/80 transition-colors duration-300 hover:text-accent">
            <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" aria-hidden />
            <span className="button-sm">Tous les projets</span>
          </TransitionLink>
          <span className="font-mono text-sm text-mute">
            <span className="text-accent">{n}</span> / {String(total).padStart(2, "0")}
          </span>
        </div>

        {(project.placeholder || project.client === "Projet conceptuel") && (
          <p data-meta role="note" className="mb-10 flex items-start gap-3 rounded-lg border border-accent/40 bg-accent/5 p-4 caption-2 text-paper/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            {project.placeholder
              ? "Ceci est un emplacement de projet. Remplacez les textes et images dans src/content/projects.ts pour présenter votre vrai travail."
              : "Projet conceptuel : la marque est fictive et a été imaginée pour illustrer une démarche de design."}
          </p>
        )}

        <p data-meta className="eyebrow mb-6 text-accent">{project.category}</p>
        <SplitReveal as="h1" text={project.title} className="display-lg max-w-[14ch] uppercase text-paper" start="top 100%" />

        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-paper/10 pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k} data-meta className="flex flex-col gap-1">
              <dt className="caption-4 text-mute">{m.k}</dt>
              <dd className={`title-3 ${m.v === "À compléter" ? "text-mute" : "text-paper"}`}>{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div data-cover className="relative mt-12 aspect-[4/5] overflow-hidden bg-ink-2 md:aspect-[16/8]" style={{ clipPath: "inset(0 0 100% 0)" }}>
        <div data-cover-inner className="absolute inset-0">
          <Media src={project.cover} alt={`Visuel principal du projet ${project.title}`} art={project.art} brand={project.brand} scene={project.coverScene} priority sizes="100vw" />
        </div>
      </div>

      <div className="px-4 md:px-8">
        <Block n="01" title="Concept">
          <Text value={project.concept} />
        </Block>

        <Block n="02" title="Identité visuelle">
          <Text value={project.identity} />
        </Block>

        <Block n="03" title="Typographie">
          <ul className="grid grid-cols-1 gap-px bg-paper/10 sm:grid-cols-2">
            {project.typography.map((f, i) => (
              <li key={f.name} className="group flex flex-col gap-8 bg-ink p-6">
                <span className={`display-md transition-colors duration-300 group-hover:text-accent ${i ? "text-outline" : "text-paper"}`}>Aa</span>
                <div className="flex flex-col gap-1">
                  <span className="title-2 text-paper">{f.name}</span>
                  <span className={`caption-5 ${f.usage.startsWith("À compléter") ? "text-mute" : "text-paper/70"}`}>{f.usage}</span>
                </div>
                <span aria-hidden className="break-all font-mono text-xs text-mute">ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="04" title="Palette de couleurs">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {project.palette.map((c) => (
              <li key={c.hex}>
                <button
                  type="button"
                  onClick={() => copy(c.hex)}
                  className="focus-ring group flex w-full flex-col overflow-hidden rounded-lg border border-paper/10 text-left transition-transform duration-500 ease-out-expo hover:-translate-y-1 active:scale-[0.98]"
                  aria-label={`Copier ${c.name}, ${c.hex}`}
                >
                  <span className="block aspect-square w-full transition-transform duration-700 ease-out-expo group-hover:scale-105" style={{ background: c.hex }} />
                  <span className="flex items-center justify-between gap-2 bg-ink p-3">
                    <span className="flex flex-col">
                      <span className="title-4 text-paper">{c.name}</span>
                      <span className="font-mono text-xs uppercase text-mute">{c.hex}</span>
                    </span>
                    {copied === c.hex ? <Check className="h-4 w-4 text-accent" aria-hidden /> : <Copy className="h-4 w-4 text-mute" aria-hidden />}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="mt-3 caption-5 text-mute">{copied ? `${copied} copié dans le presse‑papiers.` : "Cliquez sur une couleur pour copier son code."}</p>
        </Block>

        <Block n="05" title="Mockups">
          {project.gallery.length ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
              {project.gallery.map((src, i) => (
                <div key={src} data-mock className={`relative overflow-hidden rounded-lg bg-ink-2 ${i % 3 === 0 ? "aspect-[16/10] md:col-span-6" : "aspect-[4/5] md:col-span-3"}`}>
                  <Image src={src} alt={`Mockup ${i + 1} du projet ${project.title}`} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out-expo hover:scale-105" />
                </div>
              ))}
            </div>
          ) : project.brand && project.scenes?.length ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
              {project.scenes.map((scene, i) => (
                <Tilt key={scene + i} max={4} className={i === 0 ? "md:col-span-6" : "md:col-span-3"}>
                  <div data-mock className={`group relative overflow-hidden rounded-lg bg-ink-2 ${i === 0 ? "aspect-[16/10]" : "aspect-square"}`}>
                    <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105">
                      <BrandArt brand={project.brand!} scene={scene} title={`Mockup ${i + 1} du projet ${project.title}`} className="absolute inset-0 h-full w-full" />
                    </div>
                  </div>
                </Tilt>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
              {[0, 1, 2].map((i) => (
                <Tilt key={i} max={4} className={i === 0 ? "md:col-span-6" : "md:col-span-3"}>
                  <div data-mock className={`relative overflow-hidden rounded-lg border border-dashed border-paper/20 bg-ink-2 ${i === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
                    <ProjectArt variant={project.art + i} className="absolute inset-0 h-full w-full opacity-40" />
                    <span className="absolute inset-x-0 bottom-0 m-3 rounded-md bg-ink/80 p-3 caption-5 text-paper/80 backdrop-blur-md">
                      Ajoutez vos mockups dans <span className="font-mono text-accent">gallery</span>
                    </span>
                  </div>
                </Tilt>
              ))}
            </div>
          )}
        </Block>

        <Block n="06" title="Résultat final">
          <Text value={project.results} />
        </Block>
      </div>

      {/* Next project */}
      <TransitionLink
        href={`/projets/${next.slug}`}
        data-cursor="Voir le projet"
        className="focus-ring group relative mt-16 block overflow-hidden border-t border-paper/10 px-4 py-24 md:px-8 md:py-32"
      >
        <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
        <span className="relative eyebrow transition-colors duration-300 group-hover:text-ink">Projet suivant</span>
        <span className="relative mt-6 flex items-end justify-between gap-6">
          <span className="display-lg max-w-[12ch] uppercase text-paper transition-colors duration-300 group-hover:text-ink">{next.title}</span>
          <ArrowUpRight className="h-12 w-12 shrink-0 text-accent transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-ink md:h-20 md:w-20" aria-hidden />
        </span>
      </TransitionLink>
    </article>
  );
}
