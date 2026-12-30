import Link from "next/link";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// L'escola de la Tina (capítol 8 del llibre). És imaginada, i s'hi ha de dir sempre.
export function TinaStory({ lang }: { lang: Lang }) {
  const t = audiences[lang].escoles.tina;
  return (
    <div className="max-w-3xl space-y-5 text-lg leading-8 text-[#4B4450]">
      <p className="border-l-4 border-[#4E9A61] pl-4 text-base italic leading-7 text-[#4B5E50]">{t.note}</p>
      {t.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <Link href="/llibre" className="inline-block font-semibold text-[#3D7A4C] underline underline-offset-4 hover:text-[#31633D]">
        {t.cta}
      </Link>
    </div>
  );
}

// La mateixa història en un desplegable, a la pàgina d'escoles i AFAs.
export default function TinaSchool({ lang }: { lang: Lang }) {
  const t = audiences[lang].escoles.tina;
  return (
    <details className="group mt-14 rounded-[2rem] bg-[#EEF6F0]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-[2rem] p-7 transition-colors hover:bg-[#E3F0E6] md:px-10 [&::-webkit-details-marker]:hidden">
        <div>
          <h2 className="max-w-3xl text-2xl font-bold">{t.title}</h2>
          <p className="mt-2 leading-7 text-[#4B5E50]">{t.teaser}</p>
        </div>
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#3D7A4C] transition-transform group-open:rotate-180">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 7.5l5 5 5-5" />
          </svg>
        </span>
      </summary>
      <div className="px-7 pt-2 pb-10 md:px-10">
        <TinaStory lang={lang} />
      </div>
    </details>
  );
}
