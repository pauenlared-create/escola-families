import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recursos per a famílies i mestres — Escola de Famílies",
  description:
    "Materials lliures: el contracte del primer mòbil, una plantilla d'acord familiar, preguntes per portar a l'escola i preguntes per a la tutoria individual. Sense registre.",
  openGraph: {
    title: "Recursos per a famílies i mestres — Escola de Famílies",
    description:
      "El contracte del primer mòbil, preguntes per portar a l'escola i preguntes per a la tutoria individual. Materials lliures d'Escola de Famílies.",
    images: ["/acord-a-casa.jpg"],
    type: "website",
  },
};

export default function RecursosLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
