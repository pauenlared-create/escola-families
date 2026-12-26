import Image from "next/image";
import Link from "next/link";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// Pantalles del prototip (public/loudo). Es mostra un retall; «full» és el fitxer que s'obre en clicar.
// Captures de l'app (repositori loudo) amb les dades de prova, del 26 de desembre de 2026.
const screens: Record<string, { size: [number, number]; full?: string }> = {
  "grup-avui": { size: [1800, 1352], full: "grup-avui-sencera" },
  "pantalla-infant": { size: [1800, 1632] },
  "fitxa-alumne": { size: [1600, 1435], full: "fitxa-alumne-sencera" },
  "projecte-passos": { size: [1600, 1546], full: "projecte-passos-sencera" },
  tancament: { size: [1600, 1623], full: "tancament-sencera" },
  "familia-inici": { size: [780, 2158] },
  "familia-projecte": { size: [780, 2294] },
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

// Franja plegada, d'una banda a l'altra de la pantalla: sempre es veuen el títol i una frase; la resta s'obre en clicar.
function Fold({ title, teaser, color, children }: { title: string; teaser: string; color: string; children: React.ReactNode }) {
  return (
    <details className={`group ${color}`}>
      <summary className="cursor-pointer list-none px-6 py-7 transition-colors hover:bg-white/25 [&::-webkit-details-marker]:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5">
          <div>
            <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
            <p className="mt-2 leading-7 text-[#5C4F63]">{teaser}</p>
          </div>
          <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#7B5FA3] transition-transform group-open:rotate-180">
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 7.5l5 5 5-5" />
            </svg>
          </span>
        </div>
      </summary>
      <div className="px-6 pt-2 pb-14">
        <div className="mx-auto max-w-6xl">{children}</div>
      </div>
    </details>
  );
}

// Loudo: el problema, la solució i com ho fa possible. El llibre, al final. És un prototip i es presenta com a tal.
export default function LoudoSection({ lang }: { lang: Lang }) {
  const l = audiences[lang].loudo;
  const h2 = "text-3xl font-bold md:text-4xl";

  return (
    <>
      {/* ── CAPÇALERA ── */}
      <section id="loudo" className="px-6 pt-8 pb-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-5">
            <Image src="/loudo/logo-loudo.png" alt={l.eyebrow} width={640} height={549} preload className="h-auto w-32 mix-blend-multiply" />
            <span className="rounded-full bg-[#FDF1E2] px-3 py-1 text-xs font-semibold text-[#8A5212]">{l.badge}</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">{l.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B5E72]">{l.lead}</p>
          <a href="#participa" className="mt-8 inline-block rounded-full bg-[#7B5FA3] px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#6A4E8F]">
            {l.cta}
          </a>
        </div>
      </section>

      {/* ── EL PERQUÈ, PLEGAT ── */}
      <section>
        <Fold title={l.problem.title} teaser={l.problem.teaser} color="bg-[#FBE3C8]">
          <p className="max-w-3xl text-lg leading-8 text-[#5C4F63]">{l.problem.lead}</p>
          <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {l.problem.items.map((item) => (
              <li key={item.title} className="border-t border-[#E8BF92] pt-5 last:md:col-span-2">
                <h3 className="text-xl font-bold text-[#4B3A59]">{item.title}</h3>
                <p className="mt-2 max-w-3xl leading-7 text-[#5C4F63]">{item.body}</p>
              </li>
            ))}
          </ul>
        </Fold>

        <Fold title={l.solution.title} teaser={l.solution.teaser} color="bg-[#E9DFF1]">
          <p className="max-w-3xl text-lg leading-8 text-[#5C4F63]">{l.solution.lead}</p>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {l.solution.items.map((item, i) => (
              <li key={item.title}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7B5FA3] text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-[#4B3A59]">{item.title}</h3>
                <p className="mt-2 leading-7 text-[#5C4F63]">{item.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 max-w-3xl border-t border-[#CDBBDC] pt-8">
            <h3 className="text-xl font-bold text-[#4B3A59]">{l.together.title}</h3>
            <div className="mt-3 space-y-4 leading-7 text-[#5C4F63]">
              {l.together.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Fold>
      </section>

      {/* ── QUÈ FA LOUDO ── */}
      <section id="que-fa" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2}>{l.does.title}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#6B5E72]">{l.does.lead}</p>

          <h3 className="mt-10 text-2xl font-bold text-[#4B3A59]">{l.does.day.title}</h3>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-[#6B5E72]">{l.does.day.body}</p>
          <Screen image="grup-avui" alt={l.does.day.alt} title={l.enlarge} className="mt-6 rounded-xl" />

          {/* La feina es fa fora de la pantalla: abans d'ensenyar la pantalla de l'infant */}
          <div className="mt-16 rounded-[2rem] bg-[#FAF7F2] p-8 md:p-10">
            <h3 className="text-2xl font-bold text-[#4B3A59]">{l.does.hands.title}</h3>
            {l.does.hands.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 max-w-3xl text-lg leading-8 text-[#6B5E72]">{paragraph}</p>
            ))}
          </div>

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
            <div>
              <span className="block h-1.5 w-12 rounded-full bg-[#4E9A61]" />
              <h3 className="mt-5 text-xl font-bold text-[#4B3A59]">{l.does.shared.title}</h3>
              <p className="mt-3 leading-7 text-[#6B5E72]">{l.does.shared.body}</p>
            </div>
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

// El llibre va al final, després del formulari, per a qui vulgui aprofundir-hi.
export function LoudoBook({ lang }: { lang: Lang }) {
  const { book } = audiences[lang].loudo;

  return (
    <section className="px-6 pb-20">
      <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lang === "es" ? "/llibre-coberta-es.jpg" : "/llibre-coberta-ca.jpg"}
          alt={book.coverAlt}
          className="w-32 rounded-md shadow-xl"
        />
        <div>
          <h2 className="text-2xl font-bold">{book.title}</h2>
          <p className="mt-3 leading-7 text-[#6B5E72]">{book.body}</p>
          <Link href="/llibre" className="mt-4 inline-block font-semibold text-[#7B5FA3] underline underline-offset-4 hover:text-[#6A4E8F]">
            {book.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
