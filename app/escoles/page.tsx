import type { Metadata } from "next";
import AudiencePage from "@/components/AudiencePage";

export const metadata: Metadata = {
  title: "Per a escoles i AFAs — Escola de Famílies",
  description:
    "Acompanyem les escoles que volen organitzar-se per atendre cada infant, amb Loudo com a eina clau, en desenvolupament. I per a AFAs: Families+1, xerrades i recursos.",
  openGraph: {
    title: "Per a escoles i AFAs — Escola de Famílies",
    description: "Us acompanyem a atendre cada infant i a acostar les famílies a l'escola.",
    images: ["/families-biblioteca.jpg"],
    type: "website",
  },
};

export default function EscolesPage() {
  return <AudiencePage audience="escoles" />;
}
