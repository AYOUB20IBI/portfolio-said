"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { contact, services } from "@/content/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Field({
  id,
  label,
  error,
  textarea,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  error?: string;
  textarea?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  const common =
    "peer block w-full bg-transparent pb-3 pt-6 body-3 text-paper outline-none placeholder-transparent";
  return (
    <div className="group relative">
      {textarea ? (
        <textarea id={id} name={id} rows={4} placeholder={label} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`${common} resize-none`} />
      ) : (
        <input id={id} name={id} type={type} autoComplete={autoComplete} placeholder={label} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={common} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-6 origin-left body-3 text-mute transition-transform duration-500 ease-out-expo peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-accent peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
      <span aria-hidden className={`absolute inset-x-0 bottom-0 h-px ${error ? "bg-red-400" : "bg-paper/20"}`} />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo peer-focus:scale-x-100" />
      {error && (
        <p id={`${id}-err`} className="mt-2 caption-5 text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [type, setType] = useState<string>("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Indiquez votre nom.";
    if (!email) next.email = "Indiquez votre adresse e‑mail.";
    else if (!EMAIL_RE.test(email)) next.email = "Cette adresse e‑mail n'est pas valide. Exemple : nom@domaine.com";
    if (message.length < 10) next.message = "Décrivez votre projet en quelques mots (10 caractères minimum).";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const subject = `Projet${type ? ` : ${type}` : ""}, de ${name}`;

    if (contact.formEndpoint) {
      try {
        const res = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, type, message, _subject: subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        setFeedback(`Message envoyé. Merci ${name}, je vous réponds rapidement.`);
        form.reset();
        setType("");
      } catch {
        setStatus("error");
        setFeedback("L'envoi a échoué. Vérifiez votre connexion puis réessayez.");
      }
      return;
    }

    if (!contact.email) {
      setStatus("error");
      setFeedback("Aucune adresse de réception n'est configurée. Ajoutez votre e‑mail dans src/content/site.ts.");
      return;
    }

    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
    setFeedback("Votre messagerie s'est ouverte avec le message prérempli.");
  };

  return (
    <form id="contact-form" noValidate onSubmit={onSubmit} className="flex flex-col gap-8" aria-describedby="form-feedback">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Field id="name" label="Votre nom" autoComplete="name" error={errors.name} />
        <Field id="email" label="Votre e‑mail" type="email" autoComplete="email" error={errors.email} />
      </div>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 caption-4 text-mute">Type de projet (optionnel)</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => {
            const active = type === s.title;
            return (
              <button
                type="button"
                key={s.number}
                aria-pressed={active}
                onClick={() => setType(active ? "" : s.title)}
                className={`focus-ring rounded-full border px-3 py-2 button-xsm transition-colors duration-300 active:scale-[0.98] ${
                  active ? "border-accent bg-accent text-ink" : "border-paper/15 text-paper/80 hover:border-paper/50 hover:text-paper"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Field id="message" label="Parlez‑moi de votre projet" textarea error={errors.message} />

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-feedback" aria-live="polite" className={`caption-2 ${status === "error" ? "text-red-400" : "text-paper/70"}`}>
          {status === "sent" && <Check className="mr-2 inline h-4 w-4 text-accent" aria-hidden />}
          {feedback}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="focus-ring group relative inline-flex items-center gap-3 overflow-hidden rounded-lg bg-paper px-3 py-2 text-ink transition-transform duration-300 active:scale-[0.98] disabled:opacity-60"
        >
          <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
          <span className="relative button-md">{status === "sending" ? "Envoi en cours" : "Envoyer le message"}</span>
          <ArrowUpRight className="relative h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" aria-hidden />
        </button>
      </div>
    </form>
  );
}
