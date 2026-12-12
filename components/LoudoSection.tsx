import Image from "next/image";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// Presentació de Loudo a les entrades de mestres i escoles. És un prototip:
// el text el presenta com a tal. Les pantalles i la invitació són a ConstruimSection.
export default function LoudoSection({ lang }: { lang: Lang }) {
  const l = audiences[lang].loudo;

  return (
    <section id="loudo" className="scroll-mt-8 bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center gap-5">
          <Image src="/loudo/logo-loudo.png" alt={l.eyebrow} width={640} height={549} sizes="160px" className="h-auto w-32 md:w-40" />
          <span className="rounded-full bg-[#FDF1E2] px-3 py-1 text-xs font-semibold text-[#A9661A]">{l.badge}</span>
        </div>
        <h2 className="mt-8 max-w-4xl text-3xl font-bold md:text-4xl">{l.title}</h2>

        {/* El repte */}
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h3 className="text-2xl font-bold text-[#4B3A59]">{l.problemTitle}</h3>
          <div className="space-y-5 text-lg leading-8 text-[#6B5E72]">
            {l.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Les cinc claus */}
        <div className="mt-12 rounded-[1.5rem] bg-[#F3EEF7] p-6 md:p-8">
          <p className="text-lg text-[#4B3A59]">{l.keysLead}</p>
          <ol className="mt-5 flex flex-wrap gap-3">
            {l.keys.map((key, i) => (
              <li
                key={key}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-[#4B3A59] shadow-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7B5FA3] text-xs text-white">
                  {i + 1}
                </span>
                {key}
              </li>
            ))}
          </ol>
        </div>

        {/* Què fa l'escola */}
        <h3 className="mt-16 text-2xl font-bold text-[#4B3A59]">{l.schoolTitle}</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {l.schoolItems.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] bg-[#FAF7F2] p-6">
              <h4 className="text-xl font-bold text-[#7B5FA3]">{item.title}</h4>
              <p className="mt-3 text-[#6B5E72]">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Què hi veuen les famílies */}
        <div className="mt-16 grid gap-10 rounded-[2rem] bg-[#EEF6F0] p-8 md:grid-cols-[1fr_1.4fr] md:p-10">
          <div>
            <h3 className="text-2xl font-bold text-[#3D7A4C]">{l.familiesTitle}</h3>
            <p className="mt-4 text-lg leading-8 text-[#4B5E50]">{l.familiesLead}</p>
          </div>
          <div>
            <ul className="space-y-4">
              {l.familiesItems.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-7 text-[#4B5E50]">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#4E9A61]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-semibold text-[#3D7A4C]">{l.familiesClosing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
