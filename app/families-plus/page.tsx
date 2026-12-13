"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

export default function FamiliesPlusPage() {
  const [lang, setLang] = useLang("ca");
  const t = translations[lang];

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <section className="mx-auto flex max-w-6xl flex-col px-6 pt-8 pb-20">
        <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />
        <div className="pt-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">
            {t.familiesPlus.label}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{t.familiesPlus.title}</h1>

          <div className="mt-6 max-w-4xl space-y-5 text-lg leading-8 text-[#6B5E72]">
            <p>{t.familiesPlus.p1}</p>
            <p>{t.familiesPlus.p2}</p>
            <p>{t.familiesPlus.p3}</p>
            <p>{t.familiesPlus.p4}</p>
            <p>{t.familiesPlus.p5}</p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            {/* Sessió 1 */}
            <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
              <div className="relative h-64 w-full">
                <Image
                  src="/families1-infants.png"
                  alt={t.familiesPlus.s1imgAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#7B5FA3]">{t.familiesPlus.s1title}</h2>
                <p className="mt-4 text-[#6B5E72]">{t.familiesPlus.s1p1}</p>
                <p className="mt-4 text-[#6B5E72]">{t.familiesPlus.s1p2}</p>
              </div>
            </div>

            {/* Sessió 2 */}
            <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
              <div className="relative h-64 w-full">
                <Image
                  src="/families1-families.png"
                  alt={t.familiesPlus.s2imgAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#4E9A61]">{t.familiesPlus.s2title}</h2>
                <p className="mt-4 text-[#6B5E72]">{t.familiesPlus.s2p1}</p>
                <p className="mt-4 text-[#6B5E72]">{t.familiesPlus.s2p2}</p>
              </div>
            </div>

            {/* Sessió 3 */}
            <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
              <div className="relative h-64 w-full">
                <Image
                  src="/families1-trobada.webp"
                  alt={t.familiesPlus.s3imgAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#D98A2B]">{t.familiesPlus.s3title}</h2>
                <p className="mt-4 text-[#6B5E72]">{t.familiesPlus.s3p1}</p>
              </div>
            </div>

          </div>

          {/* CTA Families+1 */}
          <div className="mt-10 text-center">
            <Link
              href="/projecte#contacte"
              className="inline-block rounded-full bg-[#7B5FA3] px-8 py-4 font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors"
            >
              {t.familiesPlus.ctaContact}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
