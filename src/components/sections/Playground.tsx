"use client";

import { useRef, useState, type CSSProperties, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import { RotateCcw, MousePointerClick } from "lucide-react";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { gsap, Draggable, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Item = { id: string; style: CSSProperties; rotate: number; node: ReactNode; label: string };

const items: Item[] = [
  { id: "p1", label: "Affiche typographique", style: { left: "6%", top: "10%" }, rotate: -8, node: <div className="h-56 w-44 overflow-hidden shadow-2xl md:h-72 md:w-56"><ProjectArt variant={3} className="h-full w-full" /></div> },
  { id: "p2", label: "Composition géométrique", style: { left: "62%", top: "6%" }, rotate: 6, node: <div className="h-52 w-40 overflow-hidden shadow-2xl md:h-64 md:w-52"><ProjectArt variant={1} className="h-full w-full" /></div> },
  { id: "p3", label: "Trame en demi teinte", style: { left: "38%", top: "52%" }, rotate: -3, node: <div className="h-48 w-40 overflow-hidden shadow-2xl md:h-60 md:w-48"><ProjectArt variant={6} className="h-full w-full" /></div> },
  { id: "t1", label: "Glyphe esperluette", style: { left: "30%", top: "8%" }, rotate: 0, node: <span className="block select-none text-9xl font-bold leading-none text-accent md:text-[14rem]">&amp;</span> },
  { id: "t2", label: "Monogramme SI", style: { left: "78%", top: "54%" }, rotate: 12, node: <span className="block select-none text-8xl font-bold leading-none tracking-tighter text-outline md:text-9xl">SI</span> },
  { id: "t3", label: "Spécimen Aa", style: { left: "8%", top: "62%" }, rotate: -12, node: <span className="flex h-32 w-32 select-none items-center justify-center rounded-full bg-paper text-6xl font-bold tracking-tighter text-ink md:h-40 md:w-40">Aa</span> },
  { id: "s1", label: "Carré citron", style: { left: "54%", top: "36%" }, rotate: 18, node: <span className="block h-20 w-20 bg-accent md:h-24 md:w-24" /> },
  { id: "s2", label: "Cercle", style: { left: "84%", top: "24%" }, rotate: 0, node: <span className="block h-24 w-24 rounded-full border-2 border-paper md:h-32 md:w-32" /> },
  { id: "s3", label: "Triangle", style: { left: "22%", top: "40%" }, rotate: -20, node: <svg viewBox="0 0 100 90" className="h-20 w-24 md:h-24 md:w-28"><path d="M50 0l50 90H0z" fill="#C8FF00" /></svg> },
  { id: "s4", label: "Étiquette Fait au Maroc", style: { left: "64%", top: "76%" }, rotate: -6, node: <span className="block select-none rounded-full bg-paper px-4 py-2 caption-3 uppercase tracking-widest text-ink">Fait au Maroc ✦</span> },
  { id: "s5", label: "Étoile", style: { left: "46%", top: "18%" }, rotate: 0, node: <svg viewBox="0 0 40 40" className="h-14 w-14 text-paper"><path d="M20 0l4 16 16 4-16 4-4 16-4-16L0 20l16-4z" fill="currentColor" /></svg> },
  { id: "t4", label: "Mot expérimental", style: { left: "12%", top: "84%" }, rotate: 4, node: <span className="block select-none font-mono text-xs uppercase tracking-[0.6em] text-paper/70">grille · rythme · contraste</span> },
];

const STAMPS = [
  (c: string) => `<span style="display:block;width:44px;height:44px;border-radius:9999px;background:${c}"></span>`,
  (c: string) => `<span style="display:block;width:40px;height:40px;background:${c}"></span>`,
  (c: string) => `<svg viewBox="0 0 40 40" width="48" height="48"><path d="M20 0l4 16 16 4-16 4-4 16-4-16L0 20l16-4z" fill="${c}"/></svg>`,
  (c: string) => `<span style="display:block;font-weight:700;font-size:64px;line-height:1;color:${c}">S</span>`,
  (c: string) => `<span style="display:block;font-weight:700;font-size:64px;line-height:1;color:transparent;-webkit-text-stroke:1.5px ${c}">I</span>`,
];
const COLORS = ["#C8FF00", "#F5F5F0", "#C8FF00", "#8A8A85"];

function ProximityWord({ word }: { word: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: RPointerEvent) => {
    if (prefersReducedMotion()) return;
    const letters = ref.current?.querySelectorAll<HTMLElement>("[data-l]");
    letters?.forEach((l) => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const f = Math.max(0, 1 - d / 260);
      gsap.to(l, { scaleY: 1 + f * 0.7, color: f > 0.45 ? "#C8FF00" : "#F5F5F0", duration: 0.5, ease: "base" });
    });
  };
  const onLeave = () => {
    gsap.to(ref.current?.querySelectorAll("[data-l]") ?? [], { scaleY: 1, color: "#F5F5F0", duration: 0.8, ease: "base" });
  };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="flex justify-center overflow-hidden py-6" aria-label={word}>
      {word.split("").map((c, i) => (
        <span key={i} data-l aria-hidden className="display-xl inline-block origin-bottom text-paper">
          {c}
        </span>
      ))}
    </div>
  );
}

export function Playground() {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [stamps, setStamps] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const els = q("[data-drag]") as HTMLElement[];
      const reduce = prefersReducedMotion();
      els.forEach((el, i) => {
        gsap.set(el, { rotate: Number(el.dataset.rotate) });
        const float = reduce
          ? null
          : gsap.to(el.firstElementChild, { y: gsap.utils.random(-14, 14), rotate: gsap.utils.random(-4, 4), duration: gsap.utils.random(2.6, 4.2), ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.15 });
        Draggable.create(el, {
          type: "x,y",
          bounds: board.current,
          inertia: !reduce,
          zIndexBoost: true,
          onPress() {
            float?.pause();
            gsap.to(el, { scale: 1.06, duration: 0.3, ease: "base" });
          },
          onRelease() {
            gsap.to(el, { scale: 1, duration: 0.5, ease: "base" });
            float?.resume();
          },
          onDrag() {
            gsap.to(el, { rotate: Number(el.dataset.rotate) + gsap.utils.clamp(-12, 12, this.deltaX * 0.8), duration: 0.4 });
          },
        });
      });

      if (!reduce) {
        gsap.fromTo(
          els,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.6)", stagger: 0.06, scrollTrigger: { trigger: board.current, start: "top 70%", once: true } },
        );
      }
    },
    { scope: root },
  );

  const stamp = contextSafe((e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-drag]") || !board.current) return;
    const r = board.current.getBoundingClientRect();
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    el.dataset.stamp = "1";
    el.className = "pointer-events-none absolute";
    el.style.left = `${e.clientX - r.left}px`;
    el.style.top = `${e.clientY - r.top}px`;
    const n = Math.floor(Math.random() * STAMPS.length);
    el.innerHTML = STAMPS[n](COLORS[Math.floor(Math.random() * COLORS.length)]);
    board.current.appendChild(el);
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    gsap.fromTo(el, { scale: 0, rotate: gsap.utils.random(-90, 90) }, { scale: 1, rotate: gsap.utils.random(-25, 25), duration: 0.7, ease: "back.out(2)" });
    const all = board.current.querySelectorAll("[data-stamp]");
    if (all.length > 24) all[0].remove();
    setStamps((s) => s + 1);
  });

  const reset = contextSafe(() => {
    board.current?.querySelectorAll("[data-stamp]").forEach((s) => s.remove());
    const els = gsap.utils.toArray<HTMLElement>("[data-drag]", root.current);
    gsap.to(els, { x: 0, y: 0, duration: 1, ease: "base", stagger: 0.03 });
    els.forEach((el) => gsap.to(el, { rotate: Number(el.dataset.rotate), duration: 1, ease: "base" }));
    setStamps(0);
  });

  return (
    <section ref={root} aria-labelledby="playground-title" className="relative overflow-hidden bg-ink px-4 py-24 md:px-8 md:py-40">
      <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <span className="eyebrow">( 05 ) Laboratoire</span>
          <h2 id="playground-title" className="display-lg mt-6 uppercase">
            <span className="text-outline">Creative</span>
            <br />
            Playground<span className="text-accent">.</span>
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-4 md:col-span-4">
          <p className="body-3 text-paper/70">
            Un espace d&apos;expérimentation. Déplacez les affiches, les formes et les lettres, puis cliquez sur
            le fond pour composer votre propre affiche.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="focus-ring group inline-flex items-center gap-2 rounded-lg border border-paper/20 px-3 py-2 text-paper transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-rotate-180" aria-hidden />
              <span className="button-sm">Réorganiser</span>
            </button>
            <span className="caption-5 text-mute" aria-live="polite">
              {stamps > 0 ? `${stamps} forme${stamps > 1 ? "s" : ""} ajoutée${stamps > 1 ? "s" : ""}` : "Aucune forme ajoutée"}
            </span>
          </div>
        </div>
      </div>

      <div
        ref={board}
        onPointerDown={stamp}
        className="relative h-[760px] overflow-hidden rounded-2xl border border-paper/10 bg-ink-3 md:h-[820px]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='1' cy='1' r='1' fill='%23F5F5F0' fill-opacity='0.12'/%3E%3C/svg%3E\")",
        }}
      >
        <span className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 caption-4 text-mute">
          <MousePointerClick className="h-4 w-4 text-accent" aria-hidden />
          Glissez les éléments · cliquez sur le fond
        </span>
        <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 font-mono text-xs text-mute">
          A2 · 420 × 594 mm
        </span>

        {items.map((it) => (
          <div
            key={it.id}
            data-drag
            data-cursor="drag"
            data-rotate={it.rotate}
            role="img"
            aria-label={it.label}
            className="absolute touch-none"
            style={it.style}
          >
            <div>{it.node}</div>
          </div>
        ))}
      </div>

      <ProximityWord word="JOUER" />
    </section>
  );
}
