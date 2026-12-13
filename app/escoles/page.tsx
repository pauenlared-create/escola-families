import type { Metadata } from "next";
import AudiencePage from "@/components/AudiencePage";

export const metadata: Metadata = {
  title: "Per a escoles i AFAs — Escola de Famílies",
  description:
    "Per a escoles que volen organitzar-se per atendre cada infant i per a AFAs que volen fer activitats amb les famílies: Families+1, xerrades, recursos i Loudo, en desenvolupament.",
  openGraph: {
    title: "Per a escoles i AFAs — Escola de Famílies",
    description: "Propostes per atendre cada infant i per acostar les famílies a l'escola.",
    images: ["/families-biblioteca.jpg"],
    type: "website",
  },
};

export default function EscolesPage() {
  return <AudiencePage audience="escoles" />;
}
