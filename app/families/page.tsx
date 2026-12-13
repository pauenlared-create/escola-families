"use client";

import Image from "next/image";
import Link from "next/link";
import MoreCards from "@/components/MoreCards";
import SiteHeader from "@/components/SiteHeader";
import { audiences } from "@/lib/audiences";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

export default function FamiliesPage() {
  const [lang, setLang] = useLang("ca");
  const t = translations[lang];
  const f = audiences[lang].families;
  const mailto = `mailto:?subject=${encodeURIComponent(f.plus.mailSubject)}&body=${encodeURIComponent(f.plus.mailBody)}`;

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <section className="mx-auto flex max-w-6xl flex-col px-6 pt-8 pb-20">
        <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />

        <div className="grid items-center gap-12 pt-16 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{f.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{f.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[#6B5E72]">{f.lead}</p>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-white p-4 shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <Image src="/hero-familia-sofa.jpg" alt={t.hero.imgAlt} fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Families+1: la família el descobreix i l'AFA el demana */}
      <section id="families-plus" className="scroll-mt-8 bg-[#EEF6F0] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A4C]">{f.plus.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{f.plus.title}</h2>
            <p className="mt-6 text-lg leading-8 text-[#4B5E50]">{f.plus.body}</p>
          </div>
          <div>
            <ol className="space-y-5">
              {f.plus.steps.map((step, i) => (
                <li key={step} className="flex gap-4 text-lg leading-7 text-[#4B5E50]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3D7A4C] text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={mailto}
                className="rounded-full bg-[#3D7A4C] px-6 py-3 text-center font-semibold text-white shadow-sm hover:bg-[#31633D] transition-colors"
              >
                {f.plus.share}
              </a>
              <Link
                href="/families-plus"
                className="rounded-full bg-white px-6 py-3 text-center font-semibold text-[#3D7A4C] shadow-sm hover:bg-[#F8FBF9] transition-colors"
              >
                {f.plus.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3EEF7] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <MoreCards cards={f.items} columns={2} />
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-2xl font-bold text-[#4B3A59] md:text-3xl">{f.closingTitle}</p>
          <p className="mt-4 text-lg text-[#6B5E72]">{f.closingBody}</p>
          <Link
            href="/projecte#contacte"
            className="mt-8 inline-block rounded-full bg-[#7B5FA3] px-8 py-3 font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors"
          >
            {f.closingCta}
          </Link>
        </div>
      </section>
    </main>
  );
}
