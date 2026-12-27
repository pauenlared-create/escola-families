import type { Metadata } from "next";
import AudiencePage from "@/components/AudiencePage";

export const metadata: Metadata = {
  title: "Per a escoles i AFAs — Escola de Famílies",
  description:
    "Per a escoles que volen que cada infant avanci al seu ritme: cinc claus, un acompanyament en preparació i Loudo com a eina. I per a AFAs: Families+1, xerrades i recursos.",
  openGraph: {
    title: "Per a escoles i AFAs — Escola de Famílies",
    description: "Cinc claus per a una escola que conegui cada infant i compti amb les famílies.",
    images: ["/families-biblioteca.jpg"],
    type: "website",
  },
};

export default function EscolesPage() {
  return <AudiencePage audience="escoles" />;
}
