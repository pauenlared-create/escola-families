import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de galetes — Escola de Famílies",
  description: "Quines galetes fa servir la web d'Escola de Famílies i com pots canviar la teva elecció.",
};

export default function GaletesPage() {
  return <LegalPage doc="cookies" />;
}
