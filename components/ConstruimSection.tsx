"use client";

import { useState } from "react";
import Image from "next/image";
import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

// «Construïm Loudo amb vosaltres»: les pantalles del prototip i la invitació a participar.
// Les pantalles es mostren sempre amb el peu que diu que és un prototip amb dades inventades.
export default function ConstruimSection({ lang }: { lang: Lang }) {
  const c = audiences[lang].construim;
  const [active, setActive] = useState(0);
  const screen = c.screens[active];
  const isPhone = screen.images.length > 1;

  return (
    <section id="construim" className="scroll-mt-8 bg-[#F3EEF7] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-4xl">{c.title}</h2>
        <div className="mt-6 max-w-3xl space-y-5 text-lg leading-8 text-[#6B5E72]">
          <p>{c.p1}</p>
          <p>{c.p2}</p>
        </div>

        {/* Pantalles */}
        <div className="mt-12">
          <div role="tablist" aria-label={c.title} className="flex flex-wrap gap-2">
            {c.screens.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${s.id}`}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  i === active ? "bg-[#7B5FA3] text-white" : "bg-white text-[#4B3A59] hover:bg-[#F8F4FB]"
                }`}
              >
                {s.tab}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`panel-${screen.id}`}
            aria-labelledby={`tab-${screen.id}`}
            className="mt-6 rounded-[2rem] bg-white p-4 shadow-sm md:p-8"
          >
            <p className="text-lg text-[#4B3A59]">{screen.body}</p>
            <div className={`mt-6 flex flex-wrap items-start justify-center gap-6 ${isPhone ? "" : "mx-auto"}`}>
              {screen.images.map((img) => (
                <a
                  key={img.src}
                  href={img.src}
                  target="_blank"
                  rel="noopener"
                  title={c.enlarge}
                  className={`block overflow-hidden border border-[#E4E7EC] shadow-md transition-shadow hover:shadow-lg ${
                    isPhone ? "w-full max-w-[300px] rounded-[1.75rem]" : "w-full rounded-xl"
                  } ${screen.id === "fitxa" ? "max-w-3xl" : ""}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes={isPhone ? "300px" : "(min-width: 1024px) 1024px, 100vw"}
                    className="h-auto w-full"
                  />
                </a>
              ))}
            </div>
            <p className="mt-4 text-center text-sm italic text-[#8A7F90]">{c.caption}</p>
          </div>
        </div>

        {/* Què ens agradaria saber */}
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-[#4B3A59]">{c.questionsLead}</h3>
            <ul className="mt-6 space-y-4">
              {c.questions.map((q) => (
                <li key={q} className="flex gap-3 text-lg leading-7 text-[#6B5E72]">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#7B5FA3]" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-[#6B5E72]">{c.p3}</p>
            <a
              href="#participa"
              className="mt-6 self-start rounded-full bg-[#7B5FA3] px-8 py-3 font-semibold text-white shadow-sm hover:bg-[#6A4E8F] transition-colors"
            >
              {c.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
