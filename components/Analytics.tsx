"use client";

import { useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import {
  GA_ID,
  clearAnalyticsCookies,
  saveConsent,
  setCookieSettingsOpen,
  useConsent,
  useCookieSettingsOpen,
  type Consent,
} from "@/lib/cookieConsent";
import { useCurrentLang } from "@/lib/useLang";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const texts = {
  ca: {
    label: "Galetes",
    message:
      "Fem servir galetes d'analítica (Google Analytics) per saber com s'utilitza la web i millorar-la. Només s'activen si les acceptes.",
    policy: "Política de galetes",
    granted: "Ara mateix les tens acceptades. Si les rebutges, les esborrarem i la pàgina es tornarà a carregar.",
    denied: "Ara mateix les tens rebutjades.",
    accept: "Acceptar",
    reject: "Rebutjar",
    close: "Tancar",
  },
  es: {
    label: "Cookies",
    message:
      "Usamos cookies de analítica (Google Analytics) para saber cómo se usa la web y mejorarla. Solo se activan si las aceptas.",
    policy: "Política de cookies",
    granted: "Ahora mismo las tienes aceptadas. Si las rechazas, las borraremos y la página se volverá a cargar.",
    denied: "Ahora mismo las tienes rechazadas.",
    accept: "Aceptar",
    reject: "Rechazar",
    close: "Cerrar",
  },
};

// Interruptor oficial de Google: con `true`, gtag no mide ni escribe cookies.
function setAnalyticsDisabled(disabled: boolean) {
  Object.assign(window, { [`ga-disable-${GA_ID}`]: disabled });
}

export default function Analytics() {
  const consent = useConsent();
  const settingsOpen = useCookieSettingsOpen();
  const lang = useCurrentLang();

  // También cubre el permiso caducado y los cambios hechos en otra pestaña.
  useEffect(() => {
    if (!GA_ID || consent === "server") return;
    const granted = consent === "granted";
    setAnalyticsDisabled(!granted);
    window.gtag?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    if (!granted) clearAnalyticsCookies();
  }, [consent]);

  if (!GA_ID) return null;

  const t = texts[lang];

  const choose = (value: Consent) => {
    const googleLoaded = window.gtag !== undefined;
    saveConsent(value);
    if (value === "denied" && googleLoaded) {
      // El script de Google sigue en memoria: recargar es la única forma de quitarlo.
      setAnalyticsDisabled(true);
      clearAnalyticsCookies();
      window.location.reload();
    }
  };

  const buttonClass =
    "rounded-full bg-[#7B5FA3] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6A4E8F]";

  return (
    <>
      {/* Nada de Google se carga hasta que la persona acepta. */}
      {consent === "granted" && (
        <>
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'granted'
              });
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {(consent === null || settingsOpen) && (
        <section
          aria-label={t.label}
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/10 sm:p-5"
        >
          <p className="text-sm leading-6 text-[#4B3A59]">
            {t.message}{" "}
            <Link href="/galetes" className="font-semibold text-[#7B5FA3] underline">
              {t.policy}
            </Link>
          </p>
          {(consent === "granted" || consent === "denied") && (
            <p className="mt-2 text-sm leading-6 text-[#6B5E72]">{t[consent]}</p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
            {consent !== null && (
              <button
                type="button"
                onClick={() => setCookieSettingsOpen(false)}
                className="mr-auto py-2 text-sm font-medium text-[#6B5E72] underline"
              >
                {t.close}
              </button>
            )}
            {/* Mismo aspecto para los dos: rechazar no puede ser más difícil que aceptar. */}
            <button type="button" onClick={() => choose("denied")} className={buttonClass}>
              {t.reject}
            </button>
            <button type="button" onClick={() => choose("granted")} className={buttonClass}>
              {t.accept}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
