import Link from "next/link";
import { OWNER } from "@/lib/legal";
import type { Lang } from "@/lib/translations";

// Información básica de privacidad junto a cada formulario. Solo informa: no es
// una casilla y es independiente del permiso para publicar una experiencia.
const texts = {
  ca: {
    owner: "Responsable",
    purposeLabel: "Finalitat",
    purpose: {
      contact: "respondre el teu missatge.",
      experience:
        "revisar l'experiència, contactar amb tu si cal aclarir algun detall i, amb la teva autorització, publicar-la. El nom i el correu no es publiquen. No hi incloguis dades que permetin identificar infants ni altres persones.",
      loudo:
        "respondre't i parlar amb tu sobre el disseny de Loudo i la prova pilot. No hi incloguis dades d'alumnes.",
    },
    rights: "Pots demanar l'accés a les teves dades, rectificar-les, suprimir-les o exercir els altres drets escrivint a",
    more: "Més informació a la",
    policy: "política de privacitat",
  },
  es: {
    owner: "Responsable",
    purposeLabel: "Finalidad",
    purpose: {
      contact: "responder a tu mensaje.",
      experience:
        "revisar la experiencia, contactar contigo si hay que aclarar algún detalle y, con tu autorización, publicarla. El nombre y el correo no se publican. No incluyas datos que permitan identificar a niños ni a otras personas.",
      loudo:
        "responderte y hablar contigo sobre el diseño de Loudo y la prueba piloto. No incluyas datos de alumnos.",
    },
    rights: "Puedes pedir el acceso a tus datos, rectificarlos, suprimirlos o ejercer los demás derechos escribiendo a",
    more: "Más información en la",
    policy: "política de privacidad",
  },
};

export default function PrivacyNote({
  form,
  lang,
  className,
  linkClassName,
}: {
  form: "contact" | "experience" | "loudo";
  lang: Lang;
  className: string;
  linkClassName: string;
}) {
  const t = texts[lang];

  return (
    <p className={`text-xs leading-5 ${className}`}>
      <strong>{t.owner}:</strong> {OWNER.name}. <strong>{t.purposeLabel}:</strong> {t.purpose[form]} {t.rights}{" "}
      {OWNER.email}. {t.more}{" "}
      {/* En otra pestaña para no perder lo que ya se ha escrito en el formulario. */}
      <Link href="/privacitat" target="_blank" className={`underline ${linkClassName}`}>
        {t.policy}
      </Link>
      .
    </p>
  );
}
