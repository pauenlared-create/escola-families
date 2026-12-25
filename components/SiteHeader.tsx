"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/translations";

export default function SiteHeader({
  lang,
  setLang,
  nav,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  nav: { families: string; mestres: string; escoles: string; recursos: string; experiencies: string; projecte: string; contacte: string };
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Una entrada per a cada públic, i després el que és comú: recursos, experiències, el projecte i contacte.
  const links = [
    { href: "/families", label: nav.families },
    { href: "/mestres", label: nav.mestres },
    { href: "/escoles", label: nav.escoles },
    { href: "/recursos", label: nav.recursos },
    { href: "/experiencies", label: nav.experiencies },
    { href: "/projecte", label: nav.projecte },
    { href: "/projecte#contacte", label: nav.contacte },
  ];

  return (
    <header className="relative flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Link href="/">
          <Image
            src="/logo-escola-families-nou.png"
            alt="Escola de Famílies"
            width={200}
            height={64}
            className="h-16 w-auto"
            priority
          />
        </Link>
      </div>

      {/* Desktop nav */}
      <nav className="hidden items-center gap-5 text-sm font-medium text-[#5F5267] xl:flex">
        {links.map((item) => (
          <a key={item.href} href={item.href} className="whitespace-nowrap hover:text-[#7B5FA3] transition-colors">
            {item.label}
          </a>
        ))}

        {/* Language switcher */}
        <div className="flex overflow-hidden rounded-full border border-[#D5C9E0] bg-white text-xs font-semibold">
          <button
            onClick={() => setLang("ca")}
            className={`px-3 py-1.5 transition-colors ${lang === "ca" ? "bg-[#7B5FA3] text-white" : "text-[#5F5267] hover:bg-[#F8F4FB]"}`}
          >
            CA
          </button>
          <button
            onClick={() => setLang("es")}
            className={`px-3 py-1.5 transition-colors ${lang === "es" ? "bg-[#7B5FA3] text-white" : "text-[#5F5267] hover:bg-[#F8F4FB]"}`}
          >
            ES
          </button>
        </div>
      </nav>

      {/* Mobile: language + hamburger */}
      <div className="flex items-center gap-3 xl:hidden">
        <div className="flex overflow-hidden rounded-full border border-[#D5C9E0] bg-white text-xs font-semibold">
          <button
            onClick={() => setLang("ca")}
            className={`px-3 py-1.5 transition-colors ${lang === "ca" ? "bg-[#7B5FA3] text-white" : "text-[#5F5267]"}`}
          >
            CA
          </button>
          <button
            onClick={() => setLang("es")}
            className={`px-3 py-1.5 transition-colors ${lang === "es" ? "bg-[#7B5FA3] text-white" : "text-[#5F5267]"}`}
          >
            ES
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Obrir menú"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full bg-white shadow-sm"
        >
          <span className={`block h-0.5 w-5 bg-[#4B3A59] transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-5 bg-[#4B3A59] transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-5 bg-[#4B3A59] transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <nav className="absolute inset-x-6 top-full z-20 mt-4 flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-lg text-sm font-medium text-[#5F5267] xl:hidden">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="hover:text-[#7B5FA3] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
