"use client";

import { useState } from "react";
import PrivacyNote from "@/components/PrivacyNote";
import { audiences } from "@/lib/audiences";
import { sendForm } from "@/lib/sendForm";
import type { Lang } from "@/lib/translations";

const empty = { name: "", email: "", school: "", stage: "", message: "" };

/**
 * Formulari «Vull participar» de Loudo: nom, correu, escola, rol, etapa i un camp lliure.
 * `source` diu des de quina entrada arriba (mestres, escoles o la pàgina de Loudo) i `defaultRole`
 * preselecciona el rol més probable d'aquesta entrada.
 */
export default function LoudoForm({
  lang,
  source,
  defaultRole,
}: {
  lang: Lang;
  source: "mestres" | "escoles" | "loudo";
  defaultRole: number;
}) {
  const f = audiences[lang].form;
  const [fields, setFields] = useState(empty);
  const [role, setRole] = useState(defaultRole);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const set = (key: keyof typeof empty) => (e: { target: { value: string } }) =>
    setFields({ ...fields, [key]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    // Els valors es desen en català perquè els enviaments es llegeixin sempre igual.
    const ca = audiences.ca.form;
    try {
      await sendForm("contact", `Loudo: vull participar (${ca.roles[role]}, entrada ${source})`, {
        formulari: "Loudo · Vull participar",
        entrada: source,
        idioma: lang,
        name: fields.name,
        email: fields.email,
        escola: fields.school,
        rol: ca.roles[role],
        etapa: fields.stage === "" ? "" : ca.stages[Number(fields.stage)],
        message: fields.message,
      });
      setSent(true);
      setFields(empty);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const input =
    "w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 outline-none focus:bg-white/30 transition-colors";
  const select = `${input} [&>option]:text-[#2F2633]`;
  const label = "mb-2 block text-sm font-semibold text-white/90";

  return (
    <section id="participa" className="scroll-mt-8 px-6 py-20">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#7B5FA3] p-8 text-white md:p-10">
        <h2 className="text-center text-3xl font-bold">{f.title}</h2>
        <p className="mt-4 text-center text-lg leading-8 text-white/85">{f.lead}</p>
        <ul className="mx-auto mt-6 max-w-2xl list-disc space-y-2 pl-5 leading-7 text-white/90">
          {f.questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>

        {sent ? (
          <div className="mt-8 rounded-2xl bg-white/20 p-6 text-center" role="status">
            <p className="text-xl font-bold">{f.sentTitle}</p>
            <p className="mt-2 text-lg">{f.sentBody}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <input type="text" required placeholder={f.name} aria-label={f.name} value={fields.name} onChange={set("name")} className={input} />
              <input type="email" required placeholder={f.email} aria-label={f.email} value={fields.email} onChange={set("email")} className={input} />
            </div>

            <input type="text" required placeholder={f.school} aria-label={f.school} value={fields.school} onChange={set("school")} className={input} />

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="loudo-role" className={label}>{f.role}</label>
                <select id="loudo-role" value={role} onChange={(e) => setRole(Number(e.target.value))} className={select}>
                  {f.roles.map((r, i) => (
                    <option key={r} value={i}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="loudo-stage" className={label}>{f.stage}</label>
                <select id="loudo-stage" required value={fields.stage} onChange={set("stage")} className={select}>
                  <option value="" disabled>{f.choose}</option>
                  {f.stages.map((s, i) => (
                    <option key={s} value={i}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="loudo-message" className={label}>{f.message}</label>
              <textarea
                id="loudo-message"
                rows={5}
                placeholder={f.messagePlaceholder}
                value={fields.message}
                onChange={set("message")}
                className={`${input} resize-none`}
              />
            </div>

            {error && <p className="rounded-xl bg-red-500/40 px-4 py-3 text-sm text-white">{f.error}</p>}

            <PrivacyNote form="loudo" lang={lang} className="text-white/85" linkClassName="text-white" />

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-full bg-white px-8 py-3 font-semibold text-[#4B3A59] hover:bg-white/90 transition-colors sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? f.sending : f.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
