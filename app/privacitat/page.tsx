import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de privacitat — Escola de Famílies",
  description: "Quines dades personals tracta la web d'Escola de Famílies, per a què i quins drets tens.",
};

export default function PrivacitatPage() {
  return <LegalPage doc="privacy" />;
}
