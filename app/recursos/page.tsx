"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { translations, type Lang } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

type Recurs = {
  id: string;
  files: Record<Lang, string>;
  title: string;
  meta: string;
  body: string;
  accent: string;
};

function DownloadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function RecursCard({ item, lang, cta }: { item: Recurs; lang: Lang; cta: string }) {
  return (
    <article
      className="flex flex-col h-full rounded-[1.5rem] bg-[#FAF7F2] p-7 shadow-sm"
    >
      <span
        className="inline-block h-1.5 w-12 rounded-full"
        style={{ backgroundColor: item.accent }}
      />
      <h3
        className="mt-5 text-2xl font-bold leading-snug"
        style={{ color: item.accent }}
      >
        {item.title}
      </h3>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.08em] text-[#8B6FA3]">
        {item.meta}
      </p>
      <p className="mt-4 flex-1 leading-7 text-[#6B5E72]">{item.body}</p>
      <a
        href={item.files[lang]}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#7B5FA3] px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#6A4E8F]"
      >
        <DownloadIcon />
        {cta}
      </a>
    </article>
  );
}

export default function RecursosPage() {
  const [lang, setLang] = useLang("ca");
  const t = translations[lang];
  const r = t.recursos;

  const recursos: Recurs[] = [
    {
      id: "contracte",
      files: {
        ca: "/recursos/contracte-primer-mobil.pdf",
        es: "/recursos/contrato-primer-movil.pdf",
      },
      title: r.card1Title,
      meta: r.card1Meta,
      body: r.card1Body,
      accent: "#7B5FA3",
    },
    {
      id: "acord",
      files: {
        ca: "/recursos/el-nostre-acord.pdf",
        es: "/recursos/nuestro-acuerdo.pdf",
      },
      title: r.card2Title,
      meta: r.card2Meta,
      body: r.card2Body,
      accent: "#4E9A61",
    },
    {
      id: "preguntes",
      files: {
        ca: "/recursos/preguntes-per-parlar-ne.pdf",
        es: "/recursos/preguntas-para-hablarlo.pdf",
      },
      title: r.card3Title,
      meta: r.card3Meta,
      body: r.card3Body,
      accent: "#D98A2B",
    },
  ];

  const butxaca: Recurs = {
    id: "butxaca",
    files: {
      ca: "/recursos/preguntes-de-butxaca.pdf",
      es: "/recursos/preguntas-de-bolsillo.pdf",
    },
    title: r.card4Title,
    meta: r.card4Meta,
    body: r.card4Body,
    accent: "#4E9A61",
  };

  const tutoria: Recurs = {
    id: "tutoria",
    files: {
      ca: "/recursos/preguntes-tutoria-individual.pdf",
      es: "/recursos/preguntas-tutoria-individual.pdf",
    },
    title: r.card5Title,
    meta: r.card5Meta,
    body: r.card5Body,
    accent: "#7B5FA3",
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <section className="mx-auto flex max-w-[75rem] flex-col px-6 pt-8 pb-16">
        <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <div className="grid items-center gap-10 pt-12 md:grid-cols-2 md:gap-12 md:pt-16">
          <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F1E9F7] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#7B5FA3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7B5FA3]" />
            {r.eyebrow}
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            {r.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#6B5E72]">{r.lead}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src="/acord-a-casa.jpg"
              alt={lang === "ca" ? "Un pare i el seu fill escriuen junts un acord a la taula de la cuina, amb el mòbil apartat" : "Un padre y su hijo escriben juntos un acuerdo en la mesa de la cocina, con el móvil apartado"}
              fill
              priority
              sizes="(min-width: 768px) 550px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── ELS RECURSOS ───────────────────────────────────────────────── */}
      <section className="bg-white px-6 py-16">
        <div id="mobil" className="mx-auto max-w-6xl scroll-mt-8">
          <h2 className="text-3xl font-bold">{r.mobileTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#6B5E72]">{r.mobileLead}</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-8 md:grid-cols-3">
          {recursos.map((item) => (
            <RecursCard key={item.id} item={item} lang={lang} cta={r.cta} />
          ))}
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-x-8 gap-y-16 md:grid-cols-2">
          <div id="escola" className="flex scroll-mt-8 flex-col">
            <h2 className="mb-8 text-3xl font-bold">{r.schoolTitle}</h2>
            <RecursCard item={butxaca} lang={lang} cta={r.cta} />
          </div>
          <div id="mestres" className="flex scroll-mt-8 flex-col">
            <h2 className="mb-8 text-3xl font-bold">{r.teachersTitle}</h2>
            <RecursCard item={tutoria} lang={lang} cta={r.cta} />
          </div>
        </div>
      </section>

      {/* ── EL LLIBRE ──────────────────────────────────────────────────── */}
      <section className="bg-white px-6 pb-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[1.5rem] border border-[#EDE6F3] bg-[#FAF7F2] p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#8B6FA3]">{r.bookEyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold">{r.bookTitle}</h2>
            <p className="mt-3 leading-7 text-[#6B5E72]">{r.bookBody}</p>
          </div>
          <Link
            href="/llibre"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#7B5FA3] px-6 py-3 font-semibold text-[#7B5FA3] transition-colors hover:bg-[#F1E9F7]"
          >
            {r.bookCta}
          </Link>
        </div>
      </section>

      {/* ── D'ON SURTEN ────────────────────────────────────────────────── */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#7B5FA3] p-10 text-center text-white">
          <h2 className="text-3xl font-bold">{r.closingTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/85">
            {r.closingBody}
          </p>
          <Link
            href="/projecte#contacte"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#4B3A59] transition-colors hover:bg-white/90"
          >
            {r.closingCta}
          </Link>
        </div>
      </section>
    </main>
  );
}
