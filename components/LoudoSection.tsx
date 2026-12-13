import Image from "next/image";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// Mides de les pantalles del prototip (public/loudo). Es mostren sempre senceres.
const sizes: Record<string, [number, number]> = {
  "grup-avui": [1266, 923],
  "fitxa-alumne": [1266, 1573],
  "banc-projectes": [1266, 980],
  "familia-inici": [390, 1320],
  "familia-projecte": [390, 1076],
};

function Screen({ image, alt, title, className }: { image: string; alt: string; title: string; className: string }) {
  const [width, height] = sizes[image];
  return (
    <a
      href={`/loudo/${image}.png`}
      target="_blank"
      rel="noopener"
      title={title}
      className={`block overflow-hidden border border-[#E4E7EC] bg-[#F5F6F8] shadow-lg transition-shadow hover:shadow-xl ${className}`}
    >
      <Image
        src={`/loudo/${image}.png`}
        alt={alt}
        width={width}
        height={height}
        sizes={width < 400 ? "270px" : "(min-width: 1024px) 1024px, 100vw"}
        className="h-auto w-full"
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
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold md:text-4xl">{l.schoolTitle}</h2>
          <p className="mt-3 text-sm italic text-[#7A6F80]">{l.caption}</p>
          <ol className="mt-12 space-y-16 md:space-y-24">
            {l.steps.map((step) => (
              <li key={step.title}>
                <h3 className="text-2xl font-bold text-[#4B3A59] md:text-3xl">{step.title}</h3>
                <p className="mt-3 max-w-3xl text-lg leading-8 text-[#6B5E72]">{step.body}</p>
                <Screen image={step.image} alt={step.alt} title={l.enlarge} className="mt-6 rounded-xl md:mt-8" />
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
