"use client";

import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { Monogram } from "@/components/ui/Monogram";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useApp } from "@/components/providers/AppProvider";

export function Footer() {
  const { scrollTo } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-paper/10 bg-ink px-4 pb-6 pt-16 md:px-8">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-5">
          <Monogram className="h-12 w-12 text-paper" />
          <p className="body-6 max-w-xs text-paper/70">
            {site.name}, {site.role.toLowerCase()} basé au {site.location}.
          </p>
        </div>
        <nav aria-label="Pied de page" className="md:col-span-3 md:col-start-7">
          <p className="eyebrow mb-4">Navigation</p>
          <ul className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <li key={l.id}>
                <TransitionLink href={l.href} className="focus-ring body-5 rounded text-paper/80 transition-colors duration-300 hover:text-accent">
                  {l.label}
                </TransitionLink>
              </li>
            ))}
            <li>
              <TransitionLink href="/#contact" className="focus-ring body-5 rounded text-paper/80 transition-colors duration-300 hover:text-accent">
                Contact
              </TransitionLink>
            </li>
          </ul>
        </nav>
        <div className="flex flex-col items-start gap-4 md:col-span-3">
          <p className="eyebrow">Informations</p>
          <TransitionLink href="/mentions-legales" className="focus-ring body-5 rounded text-paper/80 transition-colors duration-300 hover:text-accent">
            Mentions légales &amp; confidentialité
          </TransitionLink>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="focus-ring group mt-2 inline-flex items-center gap-2 rounded-lg border border-paper/15 px-3 py-2 text-paper transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.98]"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1" aria-hidden />
            <span className="button-sm">Haut de page</span>
          </button>
        </div>
      </div>

      <p aria-hidden className="pointer-events-none mt-16 select-none whitespace-nowrap text-center font-bold uppercase leading-[0.8] tracking-[-0.06em] text-ink-2" style={{ fontSize: "clamp(3rem, 17.5vw, 20rem)" }}>
        Ibidarne
      </p>

      <div className="mt-6 flex flex-col justify-between gap-2 border-t border-paper/10 pt-6 sm:flex-row">
        <p className="caption-5 text-mute">© {year} {site.name}. Tous droits réservés.</p>
        <p className="caption-5 text-mute">Conçu et développé au {site.location}</p>
      </div>
    </footer>
  );
}
