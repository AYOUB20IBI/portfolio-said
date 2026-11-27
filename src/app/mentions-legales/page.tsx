import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { site, contact } from "@/content/site";
import { TransitionLink } from "@/components/ui/TransitionLink";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  description: `Mentions légales et politique de confidentialité du portfolio de ${site.name}.`,
  alternates: { canonical: "/mentions-legales" },
};

const sections = [
  {
    t: "Éditeur du site",
    p: `Ce site est le portfolio personnel de ${site.name}, ${site.role.toLowerCase()} basé au ${site.location}. Contact : ${contact.email || "adresse e‑mail à renseigner"}.`,
  },
  {
    t: "Propriété intellectuelle",
    p: "Les créations, visuels et textes présentés sur ce site sont la propriété de leur auteur ou de leurs clients respectifs. Toute reproduction sans autorisation écrite est interdite.",
  },
  {
    t: "Données personnelles",
    p: "Les informations envoyées par le formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni partagées. Vous pouvez demander leur suppression à tout moment par e‑mail.",
  },
  {
    t: "Cookies",
    p: "Ce site n'utilise aucun cookie publicitaire ni outil de suivi. Seul un réglage technique temporaire (stockage de session) est utilisé pour raccourcir l'écran de chargement lors d'une seconde visite.",
  },
  {
    t: "Hébergement",
    p: "Hébergeur à renseigner (par exemple Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États‑Unis).",
  },
];

export default function LegalPage() {
  return (
    <section className="px-4 pb-24 pt-32 md:px-8 md:pt-40">
      <TransitionLink href="/" className="focus-ring group mb-12 inline-flex items-center gap-2 rounded-lg py-2 text-paper/80 transition-colors duration-300 hover:text-accent">
        <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" aria-hidden />
        <span className="button-sm">Retour à l&apos;accueil</span>
      </TransitionLink>
      <h1 className="display-md max-w-4xl uppercase text-paper">Mentions légales &amp; confidentialité</h1>
      <div className="mt-16 flex max-w-3xl flex-col">
        {sections.map((s, i) => (
          <div key={s.t} className="grid grid-cols-1 gap-4 border-t border-paper/10 py-8 md:grid-cols-12">
            <span className="font-mono text-sm text-accent md:col-span-1">0{i + 1}</span>
            <div className="flex flex-col gap-2 md:col-span-11">
              <h2 className="heading-6 text-paper">{s.t}</h2>
              <p className="body-3 text-paper/70">{s.p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
