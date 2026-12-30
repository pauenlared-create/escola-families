import { audiences } from "@/lib/audiences";
import type { Lang } from "@/lib/translations";

const tones = ["#8B6FA3", "#7B5FA3", "#634A88", "#3D7A4C"];

// Diagrama vertical de l'acompanyament: tres passos el curs actual i el quart, el curs vinent.
export default function SupportPath({ lang }: { lang: Lang }) {
  const p = audiences[lang].escoles.path;
  const phases = [
    { label: p.now, steps: p.steps.slice(0, -1), first: 0, pill: "bg-[#F1E9F7] text-[#634A88]" },
    { label: p.next, steps: p.steps.slice(-1), first: p.steps.length - 1, pill: "bg-[#E3F0E6] text-[#31633D]" },
  ];

  return (
    <div className="relative mt-10 max-w-4xl">
      {/* La línia que uneix els passos; els cercles i les etiquetes hi van a sobre */}
      <span aria-hidden="true" className="absolute top-4 bottom-10 left-5 w-0.5 -translate-x-1/2 bg-[#D5C9E0] md:left-6" />
      {phases.map((phase) => (
        <div key={phase.label} className="relative pb-6 last:pb-0">
          <h3 className={`inline-block rounded-full px-5 py-2 text-sm font-bold uppercase tracking-[0.15em] ${phase.pill}`}>{phase.label}</h3>
          <ol start={phase.first + 1} className="mt-6 space-y-6">
            {phase.steps.map((step, i) => {
              const n = phase.first + i;
              return (
                <li key={step.title} className="relative flex gap-4 md:gap-6">
                  {/* La línia s'acaba a l'últim pas */}
                  {n === p.steps.length - 1 && <span aria-hidden="true" className="absolute top-10 bottom-0 left-0 w-10 bg-white md:w-12" />}
                  <span
                    aria-hidden="true"
                    className="relative mt-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white ring-4 ring-white md:h-12 md:w-12 md:text-lg"
                    style={{ backgroundColor: tones[n] }}
                  >
                    {n + 1}
                  </span>
                  <div
                    className="min-w-0 flex-1 rounded-[1.5rem] border-l-4 bg-[#FAF7F2] p-6 md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-8 md:p-7"
                    style={{ borderColor: tones[n] }}
                  >
                    <div>
                      <p className="text-sm font-semibold" style={{ color: tones[n] }}>{step.when}</p>
                      <h4 className="mt-1 text-xl font-bold text-[#4B3A59] md:text-2xl">{step.title}</h4>
                      <p className="mt-3 leading-7 text-[#6B5E72]">{step.body}</p>
                    </div>
                    <ul className="mt-4 space-y-2 md:mt-0">
                      {step.points.map((point) => (
                        <li key={point} className="flex gap-2.5 font-semibold leading-6 text-[#4B3A59]">
                          <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: tones[n] }} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}
