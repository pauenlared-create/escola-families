"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

const button =
  "inline-block shrink-0 rounded-full bg-[#7B5FA3] px-8 py-4 text-center font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors";

// Pàgina pròpia de Families+1: és la que reben les AFAs i les escoles.
export default function FamiliesPlusPage() {
  const [lang, setLang] = useLang("ca");
  const t = translations[lang];
  const p = t.familiesPlus;

  const sessions = [
    { title: p.s1title, body: p.s1body, src: "/families1-infants.png", alt: p.s1imgAlt, color: "text-[#7B5FA3]" },
    { title: p.s2title, body: p.s2body, src: "/families1-families.png", alt: p.s2imgAlt, color: "text-[#3D7A4C]" },
    { title: p.s3title, body: p.s3body, src: "/families1-trobada.webp", alt: p.s3imgAlt, color: "text-[#A9661A]" },
  ];

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <section className="mx-auto max-w-[75rem] px-6 pt-8 pb-16">
        <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />

        <div className="grid items-center gap-10 pt-12 md:grid-cols-2 md:gap-12 md:pt-16">
          <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{p.label}</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">{p.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5E72]">{p.lead}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src="/parlem-pantalles.jpg"
              alt={lang === "ca" ? "Una família i una mestra parlen de pantalles amb un noi, a l'aula" : "Una familia y una maestra hablan de pantallas con un chico, en el aula"}
              fill
              priority
              sizes="(min-width: 768px) 550px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <h2 className="mt-14 text-2xl font-bold md:text-3xl">{p.howTitle}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {sessions.map((s) => (
            <div key={s.src} className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
              <div className="relative aspect-[3/2]">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 370px, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className={`text-2xl font-bold ${s.color}`}>{s.title}</h3>
                <p className="mt-3 text-lg leading-7 text-[#6B5E72]">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F3EEF7] px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
          <h2 className="text-2xl font-bold md:text-3xl">{p.whyTitle}</h2>
          <p className="text-lg leading-8 text-[#5F5267]">{p.whyBody}</p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold md:text-3xl">{p.askTitle}</h2>
            <p className="mt-3 text-lg leading-8 text-[#6B5E72]">{p.askBody}</p>
          </div>
          <Link href="/projecte#contacte" className={button}>
            {p.ctaContact}
          </Link>
        </div>
      </section>
    </main>
  );
}
