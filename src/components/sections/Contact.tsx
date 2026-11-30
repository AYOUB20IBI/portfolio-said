"use client";

import { useRef } from "react";
import { ArrowUpRight, AtSign, Camera as Instagram, Briefcase as Linkedin, MessageCircle, Phone, Palette } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { contact } from "@/content/site";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { ContactForm } from "@/components/sections/ContactForm";
import { useApp } from "@/components/providers/AppProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Channel = { label: string; value: string; href: string; icon: LucideIcon; external?: boolean };

const handle = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const channels: Channel[] = [
  { label: "E‑mail", value: contact.email, href: contact.email ? `mailto:${contact.email}` : "", icon: AtSign },
  { label: "Téléphone", value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : "", icon: Phone },
  { label: "WhatsApp", value: contact.whatsapp ? `+${contact.whatsapp}` : "", href: contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : "", icon: MessageCircle, external: true },
  { label: "Instagram", value: contact.instagram ? `@${handle(contact.instagram).split("/").pop()}` : "", href: contact.instagram, icon: Instagram, external: true },
  { label: "Behance", value: contact.behance ? handle(contact.behance) : "", href: contact.behance, icon: Palette, external: true },
  { label: "LinkedIn", value: contact.linkedin ? handle(contact.linkedin) : "", href: contact.linkedin, icon: Linkedin, external: true },
].filter((c) => c.value); // only channels that are filled in

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useApp();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(
        q("[data-cta]"),
        { scale: 0.4, rotate: -30 },
        { scale: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: q("[data-cta]")[0], start: "top bottom", end: "center 60%", scrub: 0.6 } },
      );
      gsap.fromTo(
        q("[data-channel]"),
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "base", scrollTrigger: { trigger: q("[data-channels]")[0], start: "top 85%", once: true } },
      );
    },
    { scope: root },
  );

  return (
    <section id="contact" ref={root} aria-labelledby="contact-title" className="relative overflow-hidden bg-ink px-4 pb-16 pt-24 md:px-8 md:pt-40">
      <span className="eyebrow">( 06 ) Contact</span>
      <span id="contact-title" className="sr-only">Créons quelque chose d&apos;exceptionnel.</span>

      <div className="relative mt-8">
        <SplitReveal as="h2" text={"CRÉONS QUELQUE\nCHOSE D'EXCEP­TIONNEL."} className="display-lg text-paper" stagger={0.06} />

        <div className="mt-12 flex justify-end md:absolute md:-bottom-36 md:right-[4%] md:mt-0">
          <div data-cta>
            <Magnetic strength={0.45}>
              <button
                type="button"
                onClick={() => {
                  scrollTo("#contact-form");
                  setTimeout(() => document.querySelector<HTMLInputElement>("#name")?.focus({ preventScroll: true }), 900);
                }}
                className="focus-ring group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-accent text-ink md:h-56 md:w-56"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-paper transition-transform duration-700 ease-out-expo group-hover:scale-100" />
                <span className="relative flex flex-col items-center gap-2 px-6 text-center">
                  <ArrowUpRight className="h-8 w-8 transition-transform duration-500 ease-out-expo group-hover:rotate-45" aria-hidden />
                  <span className="button-md md:button-lg">Parlons de votre projet</span>
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-16 border-t border-paper/10 pt-16 md:mt-32 md:grid-cols-12 md:gap-8">
        <ul data-channels className="flex flex-col md:col-span-5">
          {channels.map((c) => {
            const Icon = c.icon;
            const inner = (
              <>
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-paper/15 text-paper transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="flex flex-col">
                    <span className="caption-4 text-mute">{c.label}</span>
                    <span className={`body-5 ${c.value ? "text-paper" : "text-mute/70"}`}>{c.value || "À renseigner"}</span>
                  </span>
                </span>
                {c.href && (
                  <ArrowUpRight className="h-4 w-4 text-mute transition-transform duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-accent" aria-hidden />
                )}
              </>
            );
            return (
              <li key={c.label} data-channel className="border-b border-paper/10">
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="focus-ring group flex items-center justify-between gap-4 py-4 transition-transform duration-500 ease-out-expo hover:translate-x-2"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-4 py-4 opacity-70" aria-disabled>
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="md:col-span-6 md:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
