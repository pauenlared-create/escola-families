"use client";

import ConstruimSection from "@/components/ConstruimSection";
import LoudoForm from "@/components/LoudoForm";
import LoudoSection from "@/components/LoudoSection";
import SiteHeader from "@/components/SiteHeader";
import { translations } from "@/lib/translations";
import { useLang } from "@/lib/useLang";

// Loudo: abans es repetia sencer a les entrades de mestres i d'escoles.
export default function LoudoPage() {
  const [lang, setLang] = useLang("ca");

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2F2633]">
      <style>{`html { scroll-behavior: smooth; }`}</style>
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-8">
        <SiteHeader lang={lang} setLang={setLang} nav={translations[lang].nav} />
      </div>
      <LoudoSection lang={lang} />
      <ConstruimSection lang={lang} />
      <LoudoForm lang={lang} source="loudo" defaultRole={0} />
    </main>
  );
}
