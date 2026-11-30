"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Copy, Check, Expand } from "lucide-react";
import type { Project } from "@/content/projects";
import { Media } from "@/components/ui/Media";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Lightbox } from "@/components/project/Lightbox";
import { useApp } from "@/components/providers/AppProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

function Block({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section data-reveal className="grid grid-cols-1 gap-8 border-t border-paper/10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
      <div className="flex items-baseline gap-4 md:col-span-4">
        <span className="font-mono text-sm text-accent">{String(n).padStart(2, "0")}</span>
        <h2 className="heading-4 text-paper">{title}</h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

function Text({ value }: { value: string }) {
  return <p className="heading-6 max-w-3xl font-normal text-paper/90 md:heading-5 md:font-normal">{value}</p>;
}

export function ProjectView({ project, index, total, next }: { project: Project; index: number; total: number; next: Project }) {
  const root = useRef<HTMLDivElement>(null);
  const { ready } = useApp();
  const [copied, setCopied] = useState<string | null>(null);
  const [viewer, setViewer] = useState<number | null>(null);
  const n = String(index + 1).padStart(2, "0");
  const cover = project.images[0];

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
      gsap.fromTo(q("[data-cover-inner]"), { scale: 1.2 }, { scale: 1, duration: 2, delay: 0.2, ease: "base" });
      gsap.to(q("[data-cover-inner]"), { yPercent: 8, ease: "none", scrollTrigger: { trigger: q("[data-cover]")[0], start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(q("[data-reveal]")).forEach((el) =>
        gsap.fromTo(el, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "base", scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
      );
      gsap.utils.toArray<HTMLElement>(q("[data-mock]")).forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 90%", once: true } }),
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
    { k: "Livrables", v: `${project.images.length} visuel${project.images.length > 1 ? "s" : ""}` },
    { k: "Format", v: project.format },
    project.client ? { k: "Client", v: project.client } : { k: "Rôle", v: "Design graphique" },
    ...(project.year ? [{ k: "Année", v: project.year }] : []),
  ];

  let block = 0;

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

        <p data-meta className="eyebrow mb-6 text-accent">{project.category}</p>
        <SplitReveal as="h1" text={project.title} className="display-lg max-w-[14ch] uppercase text-paper" start="top 100%" />
        <p data-meta className="body-3 mt-8 max-w-xl text-paper/70 md:text-lg">{project.summary}</p>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-paper/10 pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k} data-meta className="flex flex-col gap-1">
              <dt className="caption-4 text-mute">{m.k}</dt>
              <dd className="title-3 text-paper">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div data-cover className="relative mt-12 aspect-[4/5] overflow-hidden bg-ink-2 md:aspect-[16/9]" style={{ clipPath: "inset(0 0 100% 0)" }}>
        <button
          type="button"
          onClick={() => cover && setViewer(0)}
          data-cursor="Agrandir"
          aria-label={`Agrandir le visuel principal du projet ${project.title}`}
          className="focus-ring absolute inset-0 block"
        >
          <span data-cover-inner className="absolute inset-0 block">
            <Media src={cover?.src} alt={`Visuel principal du projet ${project.title}`} art={project.art} fit="showcase" priority sizes="(min-width: 768px) 60vw, 100vw" />
          </span>
        </button>
      </div>

      <div className="px-4 md:px-8">
        <Block n={++block} title="Le projet">
          <Text value={project.concept} />
        </Block>

        <Block n={++block} title="Direction visuelle">
          <Text value={project.identity} />
        </Block>

        {project.typography?.length ? (
          <Block n={++block} title="Typographie">
            <ul className="grid grid-cols-1 gap-px bg-paper/10 sm:grid-cols-2">
              {project.typography.map((f, i) => (
                <li key={f.name} className="group flex flex-col gap-8 bg-ink p-6">
                  <span className={`display-md transition-colors duration-300 group-hover:text-accent ${i ? "text-outline" : "text-paper"}`}>Aa</span>
                  <div className="flex flex-col gap-1">
                    <span className="title-2 text-paper">{f.name}</span>
                    <span className="caption-5 text-paper/70">{f.usage}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}

        <Block n={++block} title="Palette de couleurs">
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
          <p aria-live="polite" className="mt-3 caption-5 text-mute">
            {copied ? `${copied} copié dans le presse‑papiers.` : "Couleurs relevées sur les visuels. Cliquez pour copier le code."}
          </p>
        </Block>
      </div>

      {/* Gallery: every visual at its natural ratio, nothing cropped */}
      <section data-reveal aria-labelledby="visuels-title" className="border-t border-paper/10 px-4 py-16 md:px-8 md:py-24">
        <div className="mb-12 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-sm text-accent">{String(++block).padStart(2, "0")}</span>
            <h2 id="visuels-title" className="heading-4 text-paper">Visuels</h2>
          </div>
          <span className="caption-4 text-mute">Cliquez pour agrandir</span>
        </div>
        <ul className={`gap-4 ${project.images.length > 2 ? "columns-1 sm:columns-2 lg:columns-3" : "columns-1 md:columns-2"}`}>
          {project.images.map((im, i) => (
            <li key={im.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                data-mock
                data-cursor="Agrandir"
                onClick={() => setViewer(i)}
                aria-label={`Agrandir le visuel ${i + 1} du projet ${project.title}`}
                className="focus-ring group relative block w-full overflow-hidden rounded-lg bg-ink-2"
              >
                <Image
                  src={im.src}
                  alt={`${project.title}, visuel ${i + 1}`}
                  width={im.w}
                  height={im.h}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-paper opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="px-4 md:px-8">
        <Block n={++block} title="Résultat final">
          <Text value={project.results} />
        </Block>
      </div>

      {viewer !== null && (
        <Lightbox images={project.images} index={viewer} title={project.title} onChange={setViewer} onClose={() => setViewer(null)} />
      )}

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
