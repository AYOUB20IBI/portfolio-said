"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from "@/lib/gsap";

type AppContextValue = {
  /** true once the preloader has finished (hero entrance can start) */
  ready: boolean;
  setReady: (v: boolean) => void;
  lenis: Lenis | null;
  /** Navigate with the curtain transition. Handles hash links. */
  navigate: (href: string) => void;
  scrollTo: (target: string | number) => void;
  lockScroll: (locked: boolean) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pendingHash = useRef<string | null>(null);
  const transitioning = useRef(false);
  const firstPath = useRef(true);

  /* ── Lenis smooth scroll, synced with GSAP's ticker ───────── */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (lenis) {
        lenis.start();
        document.documentElement.style.overflow = "";
        lenis.scrollTo(target, { offset: 0, duration: 1.4, force: true });
        return;
      }
      if (typeof target === "number") window.scrollTo({ top: target });
      else document.querySelector(target)?.scrollIntoView();
    },
    [lenis],
  );

  const lockScroll = useCallback(
    (locked: boolean) => {
      if (lenis) {
        if (locked) lenis.stop();
        else lenis.start();
      }
      document.documentElement.style.overflow = locked ? "hidden" : "";
    },
    [lenis],
  );

  /* ── Page transition: cover, route, reveal ────────────────── */
  const navigate = useCallback(
    (href: string) => {
      const [path, hash] = href.split("#");
      const targetPath = path || pathname;

      // Same page + hash: just scroll.
      if (targetPath === pathname) {
        if (hash) scrollTo(`#${hash}`);
        else scrollTo(0);
        return;
      }
      if (transitioning.current) return;
      transitioning.current = true;
      pendingHash.current = hash ? `#${hash}` : null;

      const curtain = curtainRef.current;
      if (!curtain || prefersReducedMotion()) {
        router.push(href, { scroll: false });
        return;
      }
      gsap.set(curtain, { display: "block", yPercent: 100 });
      gsap.to(curtain, {
        yPercent: 0,
        duration: 0.7,
        ease: "power3.inOut",
        onComplete: () => router.push(targetPath + (hash ? `#${hash}` : ""), { scroll: false }),
      });
    },
    [pathname, router, scrollTo],
  );

  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    // New route mounted
    const hash = pendingHash.current;
    pendingHash.current = null;
    const jump = () => {
      if (lenis) {
        lenis.resize(); // page height changed: refresh Lenis' scroll limit before jumping
        lenis.scrollTo(hash ?? 0, { immediate: true, force: true });
      }
      else if (hash) document.querySelector(hash)?.scrollIntoView();
      else window.scrollTo(0, 0);
    };
    jump();
    // Pin spacers and layout settle after the new page's animations are created: refresh, then jump again.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        jump();
      }),
    );

    const curtain = curtainRef.current;
    if (!curtain || !transitioning.current) {
      transitioning.current = false;
      return;
    }
    gsap.to(curtain, {
      yPercent: -100,
      duration: 0.8,
      delay: 0.1,
      ease: "power3.inOut",
      onComplete: () => {
        gsap.set(curtain, { display: "none" });
        transitioning.current = false;
      },
    });
  }, [pathname, lenis]);

  return (
    <AppContext.Provider value={{ ready, setReady, lenis, navigate, scrollTo, lockScroll }}>
      {children}
      <div
        ref={curtainRef}
        aria-hidden
        className="fixed inset-0 z-[120] hidden bg-accent"
        style={{ willChange: "transform" }}
      >
        <div className="flex h-full items-center justify-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            Said Ibidarne
          </span>
        </div>
      </div>
    </AppContext.Provider>
  );
}

export { EASE };
