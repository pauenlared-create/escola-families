import Image from "next/image";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// Mides dels retalls de les pantalles del prototip (public/loudo).
const sizes: Record<string, [number, number]> = {
  "pas-avisos": [904, 338],
  "pas-grup": [904, 248],
  "pas-fitxa": [1229, 553],
  "pas-estrelles": [1229, 346],
  "pas-projectes": [846, 526],
  "familia-setmana": [390, 1000],
  "familia-conte": [390, 1000],
};

function Screen({ image, full, alt, title, className }: { image: string; full: string; alt: string; title: string; className: string }) {
  const [width, height] = sizes[image];
  return (
    <a
      href={`/loudo/${full}.png`}
      target="_blank"
      rel="noopener"
      title={title}
      className={`block overflow-x-auto overflow-y-hidden border border-[#E4E7EC] bg-[#F5F6F8] shadow-lg transition-shadow hover:shadow-xl ${className}`}
    >
      <Image
        src={`/loudo/${image}.png`}
        alt={alt}
        width={width}
        height={height}
        sizes={width < 400 ? "270px" : "(min-width: 768px) 680px, 190vw"}
        // Al mòbil, les pantalles d'ordinador es veuen ampliades i es poden lliscar de costat.
        className={width < 400 ? "h-auto w-full" : "h-auto w-[190%] max-w-none md:w-full"}
      />
    </a>
  );
}

// Loudo: una frase i una pantalla per a cada cosa que fa. És un prototip i es presenta com a tal.
export default function LoudoSection({ lang }: { lang: Lang }) {
  const l = audiences[lang].loudo;

  return (
    <>
      <section id="loudo" className="px-6 pt-8 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-5">
            <Image src="/loudo/logo-loudo.png" alt={l.eyebrow} width={640} height={549} sizes="160px" priority className="h-auto w-32 mix-blend-multiply" />
            <span className="rounded-full bg-[#FDF1E2] px-3 py-1 text-xs font-semibold text-[#8A5212]">{l.badge}</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">{l.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B5E72]">{l.lead}</p>
          <a
            href="#participa"
            className="mt-8 inline-block rounded-full bg-[#7B5FA3] px-8 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#6A4E8F]"
          >
            {l.cta}
          </a>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">{l.schoolTitle}</h2>
          <p className="mt-3 text-sm italic text-[#7A6F80]">{l.caption}</p>
          <ol className="mt-12 space-y-16 md:space-y-24">
            {l.steps.map((step, i) => (
              <li
                key={step.title}
                className={`grid items-center gap-6 md:gap-14 ${i % 2 ? "md:grid-cols-[1.7fr_1fr]" : "md:grid-cols-[1fr_1.7fr]"}`}
              >
                <div className={i % 2 ? "md:order-2" : ""}>
                  <h3 className="text-2xl font-bold text-[#4B3A59] md:text-3xl">{step.title}</h3>
                  <p className="mt-3 text-lg leading-8 text-[#6B5E72]">{step.body}</p>
                </div>
                <div className={`min-w-0 ${i % 2 ? "md:order-1" : ""}`}>
                  <Screen image={step.image} full={step.full} alt={step.alt} title={l.enlarge} className="rounded-xl" />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-16 text-center text-[#6B5E72]">{l.curriculum}</p>
        </div>
      </section>

      <section className="bg-[#EEF6F0] px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-3xl font-bold text-[#3D7A4C] md:text-4xl">{l.familiesTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-[#4B5E50]">{l.familiesLead}</p>
          </div>
          <div>
            <div className="flex items-start justify-center gap-4 md:gap-8">
              {l.familiesImages.map((img) => (
                <Screen
                  key={img.image}
                  {...img}
                  title={l.enlarge}
                  className="w-full max-w-[270px] rounded-[1.25rem] md:rounded-[1.75rem]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
