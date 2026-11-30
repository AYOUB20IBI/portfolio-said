"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ProjectImage } from "@/content/projects";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useApp } from "@/components/providers/AppProvider";

/** Fullscreen viewer: Esc closes, arrow keys navigate, focus returns to the opener. */
export function Lightbox({
  images,
  index,
  title,
  captions,
  links,
  onChange,
  onClose,
}: {
  images: ProjectImage[];
  index: number;
  title: string;
  /** Per image caption (falls back to `title`). */
  captions?: string[];
  /** Per image project link, shown as "Voir le projet". */
  links?: string[];
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const { lockScroll } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = images.length;
  const go = useCallback((d: number) => onChange((index + d + total) % total), [index, total, onChange]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      opener?.focus({ preventScroll: true });
    };
  }, [lockScroll]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const img = images[index];
  const label = captions?.[index] ?? title;
  const btn =
    "focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-paper/20 bg-ink/70 text-paper backdrop-blur-md transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink active:scale-[0.98]";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${label}, visuel ${index + 1} sur ${total}`}
      data-lenis-prevent
      className="fixed inset-0 z-[105] flex flex-col bg-ink/95 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8" onClick={(e) => e.stopPropagation()}>
        <span className="flex min-w-0 items-baseline gap-4">
          <span className="shrink-0 font-mono text-sm text-mute">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </span>
          {captions && <span className="truncate title-4 text-paper">{label}</span>}
        </span>
        <span className="flex shrink-0 items-center gap-3">
          {links?.[index] && (
            <TransitionLink href={links[index]} className="focus-ring hidden items-center gap-2 rounded-lg border border-paper/20 px-3 py-2 button-sm text-paper transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink sm:inline-flex">
              Voir le projet <ArrowUpRight className="h-4 w-4" aria-hidden />
            </TransitionLink>
          )}
        <button ref={closeRef} type="button" onClick={onClose} className={btn} aria-label="Fermer">
          <X className="h-5 w-5" aria-hidden />
        </button>
        </span>
      </div>

      <div className="relative flex-1">
        <Image
          key={img.src}
          src={img.src}
          alt={label}
          fill
          sizes="100vw"
          className="object-contain px-4 pb-4 md:px-24"
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      {total > 1 && (
        <div className="flex justify-center gap-4 pb-6" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => go(-1)} className={btn} aria-label="Visuel précédent">
            <ArrowLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} className={btn} aria-label="Visuel suivant">
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
