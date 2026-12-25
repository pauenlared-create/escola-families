// Portada: només la presentació i les tres entrades (famílies, mestres, escoles i AFAs).
// El "per què neix", cap on anem i el contacte són a /projecte.
"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

const accents = [
  { text: "text-[#7B5FA3]", ring: "hover:ring-[#7B5FA3]" },
  { text: "text-[#3D7A4C]", ring: "hover:ring-[#4E9A61]" },
  { text: "text-[#A9661A]", ring: "hover:ring-[#D98A2B]" },
];

export default function Home() {
  const [lang, setLang] = useLang("ca");
  const t = translations[lang];
  const h = t.home;

  // Enllaços antics a apartats que abans eren a la portada.
  const router = useRouter();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#families-plus") router.replace("/families-plus");
    else if (hash === "#projecte" || hash === "#visio" || hash === "#focus") router.replace("/projecte");
    else if (hash === "#contacte") router.replace("/projecte#contacte");
  }, [router]);

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <section className="mx-auto flex max-w-[75rem] flex-col px-6 pt-8 pb-24">
        <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />

        <div className="grid items-center gap-10 pt-12 md:grid-cols-[1fr_1.15fr] md:gap-12 md:pt-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6FA3]">{h.brand}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">{h.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[#6B5E72]">{h.subtitle}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src="/escola-familia-alumna.jpg"
              alt={h.imgAlt}
              fill
              priority
              sizes="(min-width: 768px) 600px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 rounded-[2rem] bg-[#F3EEF7] p-7 text-lg leading-8 text-[#4B3A59] md:mt-16 md:grid-cols-2 md:gap-12 md:p-10">
          <div>
            <h2 className="text-2xl font-bold text-[#2F2633] md:text-3xl">{h.manifestTitle}</h2>
            <p className="mt-4 text-xl leading-9">{h.intro}</p>
          </div>
          <div className="space-y-5">
            {h.manifest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <h2 className="mt-16 text-2xl font-bold md:mt-20 md:text-3xl">{h.question}</h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-[#6B5E72]">{h.lead}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {h.cards.map((card, i) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-2 ring-transparent transition hover:shadow-md ${accents[i].ring}`}
            >
              <span className="relative block aspect-[3/2] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 768px) 370px, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex flex-1 flex-col p-6">
                <span className={`flex items-center justify-between text-2xl font-bold md:text-3xl ${accents[i].text}`}>
                  {card.title}
                  <span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="mt-3 flex-1 text-lg leading-7 text-[#4B3A59]">{card.body}</span>
                <span className="mt-4 text-sm text-[#6B5E72]">{card.resources}</span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-14 text-center">
          <Link href="/projecte" className="font-semibold text-[#4B3A59] underline underline-offset-4 hover:text-[#7B5FA3]">
            {h.more}
          </Link>
        </p>
      </section>
    </main>
  );
}
