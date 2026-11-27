import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pb-10 pt-32 md:px-8">
      <span className="eyebrow">Erreur 404</span>
      <div>
        <p aria-hidden className="select-none font-bold leading-[0.8] tracking-[-0.06em] text-paper" style={{ fontSize: "clamp(8rem, 38vw, 36rem)" }}>
          4<span className="text-outline-accent">0</span>4
        </p>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="heading-3 max-w-xl text-paper">Cette page n&apos;existe pas, ou elle a changé d&apos;adresse.</h1>
          <TransitionLink
            href="/"
            className="focus-ring group inline-flex items-center gap-2 self-start rounded-lg bg-accent px-3 py-2 text-ink transition-transform duration-300 active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" aria-hidden />
            <span className="button-md">Retour à l&apos;accueil</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
