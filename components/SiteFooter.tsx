"use client";

import Link from "next/link";
import { GA_ID, setCookieSettingsOpen } from "@/lib/cookieConsent";
import { useCurrentLang } from "@/lib/useLang";

const texts = {
  ca: {
    label: "Informació legal",
    notice: "Avís legal",
    privacy: "Política de privacitat",
    cookies: "Política de galetes",
    settings: "Configurar les galetes",
  },
  es: {
    label: "Información legal",
    notice: "Aviso legal",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    settings: "Configurar las cookies",
  },
};

export default function SiteFooter() {
  const t = texts[useCurrentLang()];
  const linkClass = "transition-colors hover:text-[#7B5FA3]";

  return (
    <footer className="border-t border-[#EDE6F3] bg-white px-6 py-8 text-sm text-[#6B5E72]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="font-semibold text-[#4B3A59]">Escola de Famílies</p>
        <nav aria-label={t.label} className="flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/avis-legal" className={linkClass}>{t.notice}</Link>
          <Link href="/privacitat" className={linkClass}>{t.privacy}</Link>
          <Link href="/galetes" className={linkClass}>{t.cookies}</Link>
          {GA_ID && (
            <button type="button" onClick={() => setCookieSettingsOpen(true)} className={`cursor-pointer ${linkClass}`}>
              {t.settings}
            </button>
          )}
        </nav>
      </div>
    </footer>
  );
}
