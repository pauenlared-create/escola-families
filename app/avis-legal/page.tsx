import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Avís legal — Escola de Famílies",
  description: "Titular i condicions d'ús de la web d'Escola de Famílies.",
};

export default function AvisLegalPage() {
  return <LegalPage doc="notice" />;
}
