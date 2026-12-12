import Link from "next/link";
import type { MoreCard } from "@/lib/audiences";

const accents = ["text-[#7B5FA3]", "text-[#4E9A61]", "text-[#D98A2B]"];

// Targetes de la resta d'iniciatives, a les entrades per a cada públic.
export default function MoreCards({ cards, columns = 3 }: { cards: MoreCard[]; columns?: 2 | 3 }) {
  return (
    <div className={`grid gap-6 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {cards.map((card, i) => {
        const content = (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className={`text-2xl font-bold ${accents[i % accents.length]}`}>{card.title}</h3>
              {card.status && (
                <span className="rounded-full bg-[#F8F4FB] px-3 py-1 text-xs font-semibold text-[#7B5FA3]">{card.status}</span>
              )}
            </div>
            <p className="mt-4 flex-1 text-[#6B5E72]">{card.body}</p>
            {card.cta && <span className="mt-6 font-semibold text-[#4B3A59]">{card.cta} →</span>}
          </>
        );
        const className = "flex flex-col rounded-[1.5rem] bg-white p-6 shadow-sm";
        const linkClass = `${className} hover:shadow-md transition-shadow`;
        // Salts dins de la mateixa pàgina: amb <Link>, Next encadena les àncores (#afas#loudo).
        if (card.href?.startsWith("#")) {
          return (
            <a key={card.title} href={card.href} className={linkClass}>
              {content}
            </a>
          );
        }
        return card.href ? (
          <Link key={card.title} href={card.href} className={linkClass}>
            {content}
          </Link>
        ) : (
          <div key={card.title} className={className}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
