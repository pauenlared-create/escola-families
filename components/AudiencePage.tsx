"use client";

import Link from "next/link";
import ConstruimSection from "@/components/ConstruimSection";
import LoudoForm from "@/components/LoudoForm";
import LoudoSection from "@/components/LoudoSection";
import MoreCards from "@/components/MoreCards";
import SiteHeader from "@/components/SiteHeader";
import { audiences } from "@/lib/audiences";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

// Entrada per a mestres o per a escoles: presentació, Loudo, formulari i la resta d'iniciatives.
export default function AudiencePage({ audience }: { audience: "mestres" | "escoles" }) {
  const [lang, setLang] = useLang("ca");
  const a = audiences[lang][audience];
  const mestres = audience === "mestres" ? audiences[lang].mestres : null;
  const afa = audience === "escoles" ? audiences[lang].escoles : null;

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <style>{`html { scroll-behavior: smooth; }`}</style>

      <section className="mx-auto flex max-w-6xl flex-col px-6 pt-8 pb-20">
        <SiteHeader lang={lang} setLang={setLang} nav={translations[lang].nav} />

        <div className="max-w-4xl pt-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{a.eyebrow}</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">{a.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5E72]">{a.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {afa && (
              <a
                href="#afas"
                className="rounded-full bg-[#7B5FA3] px-6 py-3 text-center font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors"
              >
                {afa.cta3}
              </a>
            )}
            <a
              href="#loudo"
              className={`rounded-full px-6 py-3 text-center font-semibold shadow-sm transition-colors ${
                afa ? "bg-white text-[#4B3A59] hover:bg-[#F8F4FB]" : "bg-[#7B5FA3] text-white hover:bg-[#6A4E8F]"
              }`}
            >
              {a.cta1}
            </a>
            <a
              href="#participa"
              className="rounded-full bg-white px-6 py-3 text-center font-semibold text-[#4B3A59] shadow-sm hover:bg-[#F8F4FB] transition-colors"
            >
              {a.cta2}
            </a>
          </div>
        </div>
      </section>

      {/* Escoles i AFAs: tots els recursos junts */}
      {afa && (
        <section id="afas" className="scroll-mt-8 bg-[#EEF6F0] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A4C]">{afa.afaEyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{afa.afaTitle}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5E50]">{afa.afaLead}</p>
            <div className="mt-10">
              <MoreCards cards={afa.afa} />
            </div>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Link
                href="/#contacte"
                className="shrink-0 rounded-full bg-[#3D7A4C] px-8 py-3 font-semibold text-white shadow-sm hover:bg-[#31633D] transition-colors"
              >
                {afa.afaCta}
              </Link>
              <p className="text-lg text-[#4B5E50]">{afa.afaClosing}</p>
            </div>
          </div>
        </section>
      )}

      <LoudoSection lang={lang} />

      <ConstruimSection lang={lang} />

      <LoudoForm lang={lang} source={audience} defaultRole={audience === "mestres" ? 0 : 1} />

      {mestres && (
        <section className="bg-[#F3EEF7] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold md:text-4xl">{mestres.moreTitle}</h2>
            <div className="mt-10">
              <MoreCards cards={mestres.more} />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
