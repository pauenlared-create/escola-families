import type { Metadata } from "next";
import AudiencePage from "@/components/AudiencePage";

export const metadata: Metadata = {
  title: "Per a mestres — Escola de Famílies",
  description:
    "Per a mestres que volen acompanyar cada alumne al seu ritme. Coneix Loudo, l'eina que estem dissenyant per personalitzar l'aprenentatge, i ajuda'ns a fer-la.",
  openGraph: {
    title: "Per a mestres — Escola de Famílies",
    description: "Coneix Loudo, l'eina que estem dissenyant perquè cada alumne avanci al seu ritme, i ajuda'ns a fer-la.",
    images: ["/hero-familia-sofa.jpg"],
    type: "website",
  },
};

export default function MestresPage() {
  return <AudiencePage audience="mestres" />;
}
