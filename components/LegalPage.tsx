"use client";

import { Fragment } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { legal, type LegalBlock, type LegalDocId } from "@/lib/legal";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

/** Convierte [[pendiente]] y [texto](url) en elementos. El formato se explica en lib/legal.ts. */
function RichText({ text }: { text: string }) {
  const linkClass = "font-semibold text-[#7B5FA3] underline";

  return text.split(/(\[\[.+?\]\]|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("[[")) {
      return (
        <mark key={i} className="rounded bg-[#FFE58A] px-1 font-semibold text-[#2F2633]">
          {part}
        </mark>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    const [, label, href] = link;
    return href.startsWith("/") ? (
      <Link key={i} href={href} className={linkClass}>{label}</Link>
    ) : (
      <a key={i} href={href} className={linkClass}>{label}</a>
    );
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p><RichText text={block} /></p>;

  if ("list" in block) {
    return (
      <ul className="list-disc space-y-2 pl-5">
        {block.list.map((item) => (
          <li key={item}><RichText text={item} /></li>
        ))}
      </ul>
    );
  }

  // En el móvil cada fila es una ficha con sus etiquetas; desde md, una tabla normal.
  return (
    <table className="block w-full text-left text-sm leading-6 md:table">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr className="border-b border-[#D5C9E0] text-[#4B3A59]">
          {block.head.map((cell) => (
            <th key={cell} scope="col" className="py-3 pr-4 font-bold">{cell}</th>
          ))}
        </tr>
      </thead>
      <tbody className="block space-y-4 md:table-row-group">
        {block.rows.map((row) => (
          <tr key={row[0]} className="block rounded-2xl bg-[#FAF7F2] p-4 md:table-row md:border-b md:border-[#EDE6F3] md:bg-transparent">
            {row.map((cell, i) => (
              <td key={block.head[i]} className="block py-1 align-top wrap-break-word md:table-cell md:py-3 md:pr-4">
                <span aria-hidden="true" className="block text-xs font-bold text-[#7B5FA3] md:hidden">{block.head[i]}</span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function LegalPage({ doc }: { doc: LegalDocId }) {
  const [lang, setLang] = useLang("ca");
  const content = legal[lang][doc];

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <div className="mx-auto max-w-[75rem] px-6 pt-8 pb-20">
        <SiteHeader lang={lang} setLang={setLang} nav={translations[lang].nav} />

        <article className="mx-auto mt-16 max-w-4xl rounded-[2rem] bg-white p-6 shadow-sm md:p-12">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{content.title}</h1>
          <p className="mt-3 text-sm text-[#6B5E72]"><RichText text={content.updated} /></p>

          {content.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-xl font-bold">{section.title}</h2>
              <div className="mt-4 space-y-4 leading-7 text-[#5F5267]">
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
