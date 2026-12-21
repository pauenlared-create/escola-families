import Image from "next/image";
import Link from "next/link";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// Pantalles del prototip (public/loudo). Es mostra un retall; «full» és el fitxer que s'obre en clicar.
// «projecte-passos» no en té: la pantalla sencera encara té textos encavalcats a l'apartat 4.
const screens: Record<string, { size: [number, number]; full?: string }> = {
  "grup-avui": { size: [1800, 1062], full: "grup-avui-sencera" },
  "pantalla-infant": { size: [1600, 1112] },
  "fitxa-alumne": { size: [1600, 1175], full: "fitxa-alumne-sencera" },
  "projecte-passos": { size: [1800, 1081] },
  tancament: { size: [1600, 953], full: "tancament-sencera" },
  "familia-inici": { size: [390, 1320] },
  "familia-projecte": { size: [780, 2120] },
};

function Screen({ image, alt, title, className }: { image: string; alt: string; title: string; className: string }) {
  const { size: [width, height], full = image } = screens[image];
  return (
    <a
      href={`/loudo/${full}.png`}
      target="_blank"
      rel="noopener"
      title={title}
      className={`block overflow-hidden border border-[#E4E7EC] bg-[#F5F6F8] shadow-lg transition-shadow hover:shadow-xl ${className}`}
    >
      <Image src={`/loudo/${image}.png`} alt={alt} width={width} height={height} className="h-auto w-full" />
    </a>
  );
}

// Loudo: primer el llibre, després què fa. És un prototip i es presenta com a tal.
export default function LoudoSection({ lang }: { lang: Lang }) {
  const l = audiences[lang].loudo;
  const h2 = "text-3xl font-bold md:text-4xl";

  return (
    <>
      {/* ── CAPÇALERA ── */}
      <section id="loudo" className="px-6 pt-8 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-5">
            <Image src="/loudo/logo-loudo.png" alt={l.eyebrow} width={640} height={549} preload className="h-auto w-32 mix-blend-multiply" />
            <span className="rounded-full bg-[#FDF1E2] px-3 py-1 text-xs font-semibold text-[#8A5212]">{l.badge}</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">{l.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B5E72]">{l.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#llibre" className="rounded-full bg-[#7B5FA3] px-8 py-3 text-center font-semibold text-white shadow-sm transition-colors hover:bg-[#6A4E8F]">
              {l.ctaBook}
            </a>
            <a href="#participa" className="rounded-full bg-white px-8 py-3 text-center font-semibold text-[#4B3A59] shadow-sm transition-colors hover:bg-[#F8F4FB]">
              {l.cta}
            </a>
          </div>
        </div>
      </section>

      {/* ── EL LLIBRE I LES CINC CLAUS ── */}
      <section id="llibre" className="bg-[#F3EEF7] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lang === "es" ? "/llibre-coberta-es.jpg" : "/llibre-coberta-ca.jpg"}
              alt={l.book.coverAlt}
              className="w-36 rounded-md shadow-xl md:w-44"
            />
            <div>
              <h2 className={h2}>{l.book.title}</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[#6B5E72]">{l.book.body}</p>
              <p className="mt-4 leading-7 text-[#4B3A59]">
                <span className="font-semibold">{l.book.keysTitle}:</span> {l.book.keys.join(" · ")}
              </p>
              <Link
                href="/llibre"
                className="mt-7 inline-block rounded-full bg-[#7B5FA3] px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#6A4E8F]"
              >
                {l.book.cta}
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ── QUÈ FA LOUDO ── */}
      <section id="que-fa" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2}>{l.does.title}</h2>

          <h3 className="mt-10 text-2xl font-bold text-[#4B3A59]">{l.does.day.title}</h3>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-[#6B5E72]">{l.does.day.body}</p>
          <Screen image="grup-avui" alt={l.does.day.alt} title={l.enlarge} className="mt-6 rounded-xl" />

          <div className="mt-16 grid gap-x-10 gap-y-14 lg:grid-cols-2">
            {l.does.screens.map((screen) => (
              <div key={screen.image} className="flex flex-col">
                <h3 className="text-2xl font-bold text-[#4B3A59]">{screen.title}</h3>
                <p className="mt-3 text-lg leading-8 text-[#6B5E72]">{screen.body}</p>
                <Screen image={screen.image} alt={screen.alt} title={l.enlarge} className="mt-6 rounded-xl" />
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm italic text-[#7A6F80]">{l.caption}</p>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[2.4fr_1fr]">
            {/* Leo, l'assistent del mestre */}
            <div className="grid items-center gap-8 rounded-[2rem] bg-[#FAF7F2] p-8 md:grid-cols-[auto_1fr] md:p-10">
              <Image src="/loudo/leo.png" alt={l.leo.alt} width={517} height={390} className="mx-auto h-auto w-52 md:w-60" />
              <div>
                <h3 className="text-2xl font-bold text-[#4B3A59]">{l.leo.title}</h3>
                <p className="mt-3 leading-7 text-[#6B5E72]">{l.leo.body}</p>
              </div>
            </div>
            {l.does.cards.map((card) => (
              <div key={card.title}>
                <span className="block h-1.5 w-12 rounded-full bg-[#4E9A61]" />
                <h3 className="mt-5 text-xl font-bold text-[#4B3A59]">{card.title}</h3>
                <p className="mt-3 leading-7 text-[#6B5E72]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUNCIONA AMB EL QUE JA FEU ── */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2}>{l.works.title}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#6B5E72]">{l.works.lead}</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {l.works.years.map((year) => (
              <li key={year.when} className="rounded-[1.5rem] bg-white p-7 shadow-sm">
                <p className="font-semibold text-[#7B5FA3]">{year.when}</p>
                <p className="mt-2 text-lg leading-7 text-[#6B5E72]">{year.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm leading-6 text-[#7A6F80]">{l.decree}</p>
        </div>
      </section>

      {/* ── FAMÍLIES ── */}
      <section className="bg-[#EEF6F0] px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className={`${h2} text-[#3D7A4C]`}>{l.familiesTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-[#4B5E50]">{l.familiesLead}</p>
            <p className="mt-4 text-sm italic text-[#4B5E50]">{l.caption}</p>
          </div>
          <div className="flex items-start justify-center gap-4 md:gap-8">
            {l.familiesImages.map((img) => (
              <Screen key={img.image} {...img} title={l.enlarge} className="w-full max-w-[270px] rounded-[1.25rem] md:rounded-[1.75rem]" />
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
