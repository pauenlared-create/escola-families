"use client";

import Image from "next/image";
import Link from "next/link";
import MoreCards from "@/components/MoreCards";
import SiteHeader from "@/components/SiteHeader";
import SupportPath from "@/components/SupportPath";
import TinaSchool from "@/components/TinaSchool";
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
  const card = translations[lang].home.cards[mestres ? 1 : 2];

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <style>{`html { scroll-behavior: smooth; }`}</style>

      <section className="mx-auto flex max-w-[75rem] flex-col px-6 pt-8 pb-20">
        <SiteHeader lang={lang} setLang={setLang} nav={translations[lang].nav} />

        <div className="grid items-center gap-10 pt-12 md:grid-cols-2 md:gap-12 md:pt-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{a.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{a.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[#6B5E72]">{a.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {afa ? (
                <>
                  <a href="#recorregut" className={primary}>
                    {afa.cta1}
                  </a>
                  <a href="#afas" className={secondary}>
                    {afa.cta3}
                  </a>
                </>
              ) : (
                <Link href="/loudo" className={primary}>
                  {a.cta1}
                </Link>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image src={card.image} alt={card.alt} fill priority sizes="(min-width: 768px) 550px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Escoles: la mirada, l'escola de la Tina, el recorregut de l'acompanyament amb les quatre claus i Loudo */}
      {afa && (
        <section id="acompanyament" className="scroll-mt-8 bg-white px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{afa.support.eyebrow}</p>
            <h2 className="max-w-3xl text-3xl font-bold md:text-4xl">{afa.support.title}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5E72]">{afa.support.lead}</p>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {afa.support.view.map((item) => (
                <li key={item.title} className="border-t-2 border-[#D5C9E0] pt-5">
                  <h3 className="text-xl font-bold text-[#4B3A59]">{item.title}</h3>
                  <p className="mt-2 leading-7 text-[#6B5E72]">{item.body}</p>
                </li>
              ))}
            </ul>

            <TinaSchool lang={lang} />

            <div id="recorregut" className="mt-20 scroll-mt-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{afa.path.eyebrow}</p>
              <h2 className="text-3xl font-bold md:text-4xl">{afa.path.title}</h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5E72]">{afa.path.lead}</p>
              <SupportPath lang={lang} />
            </div>

            <h3 className="mt-16 text-2xl font-bold md:text-3xl">{afa.support.keysTitle}</h3>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5E72]">{afa.support.keysLead}</p>
            <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {afa.support.keys.map((key, i) => (
                <li key={key.title} className="flex gap-5">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7B5FA3] font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="text-xl font-bold text-[#4B3A59]">{key.title}</h4>
                    <p className="mt-1 font-semibold text-[#7B5FA3]">{key.question}</p>
                    <p className="mt-2 leading-7 text-[#6B5E72]">{key.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-14 rounded-[2rem] bg-[#7B5FA3] p-7 text-white md:p-10">
              <h2 className="max-w-3xl text-2xl font-bold md:text-3xl">{afa.support.askTitle}</h2>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-white/90">{afa.support.askBody}</p>
              <Link href="/projecte#contacte" className={`mt-7 inline-block ${secondary}`}>
                {afa.support.cta}
              </Link>
            </div>

            <div id="loudo" className="mt-16 grid scroll-mt-8 items-center gap-10 rounded-[2rem] bg-[#F3EEF7] p-7 md:grid-cols-2 md:gap-12 md:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7B5FA3]">{afa.support.tool.eyebrow}</p>
                  <span className="rounded-full bg-[#FDF1E2] px-3 py-1 text-xs font-semibold text-[#8A5212]">{loudo.badge}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold md:text-3xl">{afa.support.tool.title}</h3>
                {afa.support.tool.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-7 text-[#5C4F63]">{paragraph}</p>
                ))}
                <Link href="/loudo" className={`mt-7 inline-block ${secondary}`}>
                  {afa.support.tool.cta}
                </Link>
              </div>
              <figure>
                <Image
                  src="/loudo/grup-avui.png"
                  alt={loudo.does.day.alt}
                  width={1800}
                  height={1352}
                  sizes="(min-width: 768px) 520px, 100vw"
                  className="h-auto w-full rounded-xl border border-[#E4E7EC] shadow-lg"
                />
                <figcaption className="mt-3 text-center text-sm italic text-[#7A6F80]">{loudo.caption}</figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      {/* El llibre, abans dels recursos */}
      {afa && (
        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lang === "es" ? "/llibre-coberta-es.jpg" : "/llibre-coberta-ca.jpg"}
              alt={afa.book.coverAlt}
              className="w-32 rounded-md shadow-xl"
            />
            <div>
              <h2 className="text-2xl font-bold">{afa.book.title}</h2>
              <p className="mt-3 leading-7 text-[#6B5E72]">{afa.book.body}</p>
              <Link href="/llibre" className="mt-4 inline-block font-semibold text-[#7B5FA3] underline underline-offset-4 hover:text-[#6A4E8F]">
                {afa.book.cta}
              </Link>
            </div>
          </div>
        </section>
      )}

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
                <h2 className="mt-6 text-3xl font-bold">{loudo.teaser}</h2>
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
                  src="/loudo/grup-avui.png"
                  alt={loudo.does.day.alt}
                  width={1800}
                  height={1352}
                  sizes="(min-width: 768px) 550px, 100vw"
                  className="h-auto w-full rounded-xl border border-[#E4E7EC] shadow-lg"
                />
                <figcaption className="mt-3 text-center text-sm italic text-[#7A6F80]">{loudo.caption}</figcaption>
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
