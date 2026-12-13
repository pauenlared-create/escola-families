"use client";

import Image from "next/image";
import Link from "next/link";
import MoreCards from "@/components/MoreCards";
import SiteHeader from "@/components/SiteHeader";
import { audiences } from "@/lib/audiences";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

const primary =
  "rounded-full bg-[#7B5FA3] px-6 py-3 text-center font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors";
const secondary =
  "rounded-full bg-white px-6 py-3 text-center font-semibold text-[#4B3A59] shadow-sm hover:bg-[#F8F4FB] transition-colors";

// Entrada per a mestres o per a escoles i AFAs. Loudo té pàgina pròpia: /loudo.
export default function AudiencePage({ audience }: { audience: "mestres" | "escoles" }) {
  const [lang, setLang] = useLang("ca");
  const a = audiences[lang][audience];
  const mestres = audience === "mestres" ? audiences[lang].mestres : null;
  const afa = audience === "escoles" ? audiences[lang].escoles : null;
  const loudo = audiences[lang].loudo;
  const screen = audiences[lang].construim;
  const card = translations[lang].home.cards[mestres ? 1 : 2];

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <style>{`html { scroll-behavior: smooth; }`}</style>

      <section className="mx-auto flex max-w-6xl flex-col px-6 pt-8 pb-20">
        <SiteHeader lang={lang} setLang={setLang} nav={translations[lang].nav} />

        <div className="grid items-center gap-10 pt-12 md:grid-cols-2 md:gap-12 md:pt-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{a.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{a.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[#6B5E72]">{a.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {afa && (
                <a href="#afas" className={primary}>
                  {afa.cta3}
                </a>
              )}
              <Link href="/loudo" className={afa ? secondary : primary}>
                {a.cta1}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image src={card.image} alt={card.alt} fill priority sizes="(min-width: 768px) 550px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Escoles i AFAs: tots els recursos junts */}
      {afa && (
        <section id="afas" className="scroll-mt-8 bg-[#EEF6F0] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold md:text-4xl">{afa.afaTitle}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5E50]">{afa.afaLead}</p>
            <div className="mt-10">
              <MoreCards cards={afa.afa} />
            </div>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Link
                href="/projecte#contacte"
                className="shrink-0 rounded-full bg-[#3D7A4C] px-8 py-3 font-semibold text-white shadow-sm hover:bg-[#31633D] transition-colors"
              >
                {afa.afaCta}
              </Link>
              <p className="text-lg text-[#4B5E50]">{afa.afaClosing}</p>
            </div>
          </div>
        </section>
      )}

      {/* Mestres: Loudo en un cop d'ull, i la resta */}
      {mestres && (
        <>
          <section id="loudo" className="scroll-mt-8 bg-white px-6 py-20">
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
              <div>
                <div className="flex flex-wrap items-center gap-5">
                  <Image src="/loudo/logo-loudo.png" alt={loudo.eyebrow} width={640} height={549} sizes="128px" className="h-auto w-28" />
                  <span className="rounded-full bg-[#FDF1E2] px-3 py-1 text-xs font-semibold text-[#A9661A]">{loudo.badge}</span>
                </div>
                <h2 className="mt-6 text-3xl font-bold">{loudo.title}</h2>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/loudo" className={primary}>
                    {mestres.cta1}
                  </Link>
                  <Link href="/loudo#participa" className={`${secondary} ring-1 ring-[#D5C9E0]`}>
                    {mestres.cta2}
                  </Link>
                </div>
              </div>
              <figure>
                <Image
                  src={screen.screens[0].images[0].src}
                  alt={screen.screens[0].images[0].alt}
                  width={screen.screens[0].images[0].width}
                  height={screen.screens[0].images[0].height}
                  sizes="(min-width: 768px) 550px, 100vw"
                  className="h-auto w-full rounded-xl border border-[#E4E7EC] shadow-lg"
                />
                <figcaption className="mt-3 text-center text-sm italic text-[#7A6F80]">{screen.caption}</figcaption>
              </figure>
            </div>
          </section>

          <section className="bg-[#F3EEF7] px-6 py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-3xl font-bold md:text-4xl">{mestres.moreTitle}</h2>
              <div className="mt-10">
                <MoreCards cards={mestres.more} />
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
