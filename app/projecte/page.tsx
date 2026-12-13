// Sobre el projecte: per què neix, cap on anem i contacte. Abans era a la portada.
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PrivacyNote from "@/components/PrivacyNote";
import SiteHeader from "@/components/SiteHeader";
import { sendForm } from "@/lib/sendForm";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

// ─── Component ──────────────────────────────────────────────────────────────

export default function ProjectePage() {
  const [lang, setLang] = useLang("ca");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formError, setFormError] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const t = translations[lang];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSending(true);
    setFormError(false);
    try {
      await sendForm("contact", "Nou missatge des de escoladefamilies.cat", {
        name: formState.name,
        email: formState.email,
        message: formState.message,
      });
      setFormSent(true);
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setFormError(true);
    } finally {
      setFormSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hola@escoladefamilies.cat");
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // El navegador no permet copiar automàticament; l'usuari sempre pot fer-ho a mà
    }
  };

  return (
    <>
      <style>{`html { scroll-behavior: smooth; }`}</style>

      <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">

        <section className="mx-auto flex max-w-[75rem] flex-col px-6 pt-8">

          <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />

        </section>

        {/* ── SOBRE EL PROJECTE ─────────────────────────────────────────── */}
        <section id="projecte" className="px-6 pt-12 pb-20 md:pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{t.projecte.label}</p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{t.projecte.title}</h1>
              <div className="mt-6 space-y-5 text-lg leading-8 text-[#6B5E72]">
                <p>{t.projecte.p1}</p>
                <p>{t.projecte.p2}</p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/sortida-escola.jpg"
                alt={
                  lang === "ca"
                    ? "A la sortida de l'escola, una nena ensenya la seva maqueta a la família i a la mestra"
                    : "A la salida de la escuela, una niña enseña su maqueta a la familia y a la maestra"
                }
                fill
                priority
                sizes="(min-width: 768px) 550px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── TRES FOCUS ───────────────────────────────────────────────── */}
        <section id="focus" className="bg-[#F3EEF7] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold md:text-4xl">{t.focus.title}</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {t.focus.cards.map((card, i) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group flex flex-col rounded-[1.5rem] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h3 className={`text-2xl font-bold ${["text-[#7B5FA3]", "text-[#3D7A4C]", "text-[#A9661A]"][i]}`}>{card.title}</h3>
                  <p className="mt-4 flex-1 text-[#6B5E72]">{card.body}</p>
                  <span className="mt-6 font-semibold text-[#4B3A59] transition-colors group-hover:text-[#7B5FA3]">{card.cta} →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── CAP ON ANEM ──────────────────────────────────────────────── */}
        <section id="visio" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">
              {t.visio.label}
            </p>
            <h2 className="max-w-4xl text-3xl font-bold md:text-4xl">{t.visio.title}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5E72]">{t.visio.lead}</p>

            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {t.visio.steps.map((step, i) => (
                <li key={step.title} className="flex flex-col rounded-[1.5rem] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">
                      {step.when}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        i === 0 ? "bg-[#E6F2E9] text-[#3D7A4C]" : "bg-[#F8F4FB] text-[#7B5FA3]"
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-[#4B3A59]">{step.title}</h3>
                  <p className="mt-4 text-[#6B5E72]">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 flex flex-col items-center gap-4 text-center">
              <p className="text-xl font-semibold text-[#4B3A59]">{t.visio.closing}</p>
              <a
                href="/loudo"
                className="inline-block rounded-full bg-[#7B5FA3] px-8 py-3 font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors"
              >
                {t.visio.cta}
              </a>
            </div>
          </div>
        </section>

        {/* ── CONTACTE ─────────────────────────────────────────────────── */}
        <section id="contacte" className="px-6 py-20">
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#7B5FA3] p-10 text-white">
            <h2 className="text-3xl font-bold text-center">{t.contacte.title}</h2>
            <p className="mt-4 text-center text-lg leading-8 text-white/85">{t.contacte.body}</p>

            {formSent ? (
              <div className="mt-8 rounded-2xl bg-white/20 p-6 text-center">
                <p className="text-lg font-semibold">
                  {lang === "ca" ? "Missatge enviat! Ens posarem en contacte aviat." : "¡Mensaje enviado! Nos pondremos en contacto pronto."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-8 space-y-4">
                <input
                  type="text"
                  required
                  placeholder={t.contacte.namePlaceholder}
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 outline-none focus:bg-white/30 transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder={t.contacte.emailPlaceholder}
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 outline-none focus:bg-white/30 transition-colors"
                />
                <textarea
                  rows={4}
                  required
                  placeholder={t.contacte.messagePlaceholder}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 outline-none focus:bg-white/30 transition-colors resize-none"
                />
                {formError && (
                  <p className="text-sm text-white bg-red-500/40 rounded-xl px-4 py-3">
                    {lang === "ca"
                      ? "Hi ha hagut un problema en enviar el missatge. Torna-ho a provar o escriu-nos directament a hola@escoladefamilies.cat."
                      : "Ha habido un problema al enviar el mensaje. Inténtalo de nuevo o escríbenos directamente a hola@escoladefamilies.cat."}
                  </p>
                )}
                <PrivacyNote form="contact" lang={lang} className="text-white/85" linkClassName="text-white" />
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                  <button
                    type="submit"
                    disabled={formSending}
                    className="w-full rounded-full bg-white px-6 py-3 font-semibold text-[#4B3A59] hover:bg-white/90 transition-colors sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formSending
                      ? lang === "ca" ? "Enviant…" : "Enviando…"
                      : t.contacte.submit}
                  </button>
                  <p className="text-sm text-white/70">
                    {t.contacte.or}{" "}
                    <a href="mailto:hola@escoladefamilies.cat" className="underline text-white">
                      hola@escoladefamilies.cat
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="ml-2 underline text-white/80 hover:text-white transition-colors"
                    >
                      {emailCopied
                        ? lang === "ca" ? "Copiat!" : "¡Copiado!"
                        : lang === "ca" ? "(copiar)" : "(copiar)"}
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </section>

      </main>
    </>
  );
}
