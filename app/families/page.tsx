"use client";

import Image from "next/image";
import Link from "next/link";
import MoreCards from "@/components/MoreCards";
import SiteHeader from "@/components/SiteHeader";
import { audiences } from "@/lib/audiences";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

// Una foto per a cada trobada de Families+1
const photos = [
  { src: "/families1-infants.jpg", alt: "s1imgAlt" },
  { src: "/families1-families.jpg", alt: "s2imgAlt" },
  { src: "/families1-trobada.webp", alt: "s3imgAlt" },
] as const;

export default function FamiliesPage() {
  const [lang, setLang] = useLang("ca");
  const t = translations[lang];
  const f = audiences[lang].families;
  const mailto = `mailto:?subject=${encodeURIComponent(f.plus.mailSubject)}&body=${encodeURIComponent(f.plus.mailBody)}`;

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <section className="mx-auto flex max-w-[75rem] flex-col px-6 pt-8 pb-20">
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

      {/* Families+1: primer què és, després com demanar-lo */}
      <section id="families-plus" className="scroll-mt-8 bg-[#EEF6F0] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A4C]">{f.plus.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{f.plus.title}</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5E50]">{f.plus.body}</p>

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {f.plus.steps.map((step, i) => (
              <li key={step.title} className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
                <div className="relative aspect-[3/2]">
                  <Image src={photos[i].src} alt={t.familiesPlus[photos[i].alt]} fill sizes="(min-width: 768px) 370px, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#3D7A4C]">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-2 text-lg leading-7 text-[#4B5E50]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <Link href="/families-plus" className="font-semibold text-[#3D7A4C] underline underline-offset-4 hover:text-[#31633D]">
              {f.plus.cta}
            </Link>
          </div>

          <div className="mt-12 flex flex-col gap-6 rounded-[1.5rem] bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold">{f.plus.askTitle}</h3>
              <p className="mt-2 text-lg leading-7 text-[#4B5E50]">{f.plus.askBody}</p>
            </div>
            <a
              href={mailto}
              className="shrink-0 rounded-full bg-[#3D7A4C] px-6 py-3 text-center font-semibold text-white shadow-sm hover:bg-[#31633D] transition-colors"
            >
              {f.plus.share}
            </a>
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
