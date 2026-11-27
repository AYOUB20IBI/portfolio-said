"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { navLinks, contact, site } from "@/content/site";
import { Monogram } from "@/components/ui/Monogram";
import { Magnetic } from "@/components/ui/Magnetic";
import { RollText } from "@/components/ui/RollText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useApp } from "@/components/providers/AppProvider";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function Nav() {
  const pathname = usePathname();
  const { ready, lockScroll } = useApp();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");
  const [hidden, setHidden] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isHome = pathname === "/";

  /* Entrance after preloader */
  useEffect(() => {
    if (!ready || !barRef.current) return;
    gsap.fromTo(barRef.current, { yPercent: -150, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, delay: 0.5, ease: "base" });
  }, [ready]);

  /* Active section on the home page */
  useEffect(() => {
    if (!isHome) return;
    const sections = [...navLinks.map((l) => l.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  /* Hide on scroll down, show on scroll up (rAF throttled) */
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setHidden(y > 300 && y > last + 4);
        if (y < last - 4 || y < 300) setHidden(false);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mobile menu animation */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    lockScroll(open);
    const items = panel.querySelectorAll("[data-menu-item]");
    const reduce = prefersReducedMotion();
    if (open) {
      gsap.set(panel, { display: "flex" });
      gsap.fromTo(panel, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: reduce ? 0.01 : 0.7, ease: "power4.inOut" });
      gsap.fromTo(
        items,
        { y: reduce ? 0 : 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "base", delay: reduce ? 0 : 0.35, stagger: { each: Math.min(0.06, 0.4 / items.length) } },
      );
    } else {
      gsap.to(panel, {
        clipPath: "inset(0 0 100% 0)",
        duration: reduce ? 0.01 : 0.6,
        ease: "power4.inOut",
        onComplete: () => { gsap.set(panel, { display: "none" }); },
      });
    }
  }, [open, lockScroll]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (id: string) => isHome && active === id;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4 md:pt-6">
      <div
        ref={barRef}
        className="pointer-events-auto w-full max-w-5xl transition-transform duration-500 ease-out-expo"
        style={{ opacity: 0, translate: hidden && !open ? "0 -160%" : "0 0" }}
      >
        <nav
          aria-label="Navigation principale"
          className="flex items-center justify-between gap-4 rounded-2xl border border-paper/10 bg-ink/60 p-2 backdrop-blur-xl"
        >
          <TransitionLink
            href="/#accueil"
            aria-label={`${site.name}, retour à l'accueil`}
            className="focus-ring flex items-center gap-3 rounded-lg p-1 pr-3 text-paper"
          >
            <Monogram className="h-9 w-9" />
            <span className="title-4 hidden leading-none lg:block">
              Said<br />
              <span className="text-mute">Ibidarne</span>
            </span>
          </TransitionLink>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <TransitionLink
                  href={l.href}
                  aria-current={isActive(l.id) ? "true" : undefined}
                  className={`focus-ring group relative flex items-center gap-2 rounded-lg px-3 py-2 title-4 transition-colors duration-300 ${
                    isActive(l.id) ? "text-paper" : "text-mute hover:text-paper"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-500 ease-out-expo ${
                      isActive(l.id) ? "scale-100" : "scale-0"
                    }`}
                  />
                  <RollText>{l.label}</RollText>
                </TransitionLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.25} className="hidden sm:inline-block">
              <TransitionLink
                href="/#contact"
                className="focus-ring group relative flex items-center gap-2 overflow-hidden rounded-lg bg-accent px-3 py-2 text-ink transition-transform duration-300 active:scale-[0.98]"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                <span className="relative button-sm"><RollText>Travaillons ensemble</RollText></span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" aria-hidden />
              </TransitionLink>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="focus-ring relative flex h-10 w-10 items-center justify-center rounded-lg bg-ink-2 md:hidden"
            >
              <span
                className="absolute h-0.5 w-5 bg-paper transition-transform duration-500 ease-out-expo"
                style={{ transform: open ? "rotate(45deg)" : "translateY(-4px)" }}
              />
              <span
                className="absolute h-0.5 w-5 bg-paper transition-transform duration-500 ease-out-expo"
                style={{ transform: open ? "rotate(-45deg)" : "translateY(4px)" }}
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile fullscreen menu */}
      <div
        id="menu-mobile"
        ref={panelRef}
        className="pointer-events-auto fixed inset-0 -z-10 hidden flex-col justify-between bg-ink/95 px-6 pb-10 pt-32 backdrop-blur-2xl md:hidden"
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((l, i) => (
            <li key={l.id} data-menu-item className="overflow-hidden border-b border-paper/10 pb-2">
              <TransitionLink
                href={l.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="focus-ring flex items-baseline gap-4 rounded-lg"
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className={`display-md ${isActive(l.id) ? "text-accent" : "text-paper"}`}>{l.label}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <div data-menu-item className="flex flex-col gap-4">
          <TransitionLink
            href="/#contact"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="focus-ring flex items-center justify-between rounded-lg bg-accent px-3 py-2 text-ink"
          >
            <span className="button-md">Travaillons ensemble</span>
            <ArrowUpRight className="h-5 w-5" aria-hidden />
          </TransitionLink>
          <p className="caption-5 text-mute">
            {contact.email || "Infographiste & Graphic Designer"} · {site.location}
          </p>
        </div>
      </div>
    </header>
  );
}
