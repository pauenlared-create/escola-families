import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Families+1 — Escola de Famílies",
  description:
    "Un programa per a escoles, AFAs i famílies on infants i adults parlen de l'arribada del primer mòbil, s'escolten i construeixen acords junts.",
  openGraph: {
    title: "Families+1 — Converses que deixen empremta",
    description: "Infants i famílies parlen de l'arribada del primer mòbil i construeixen acords junts, dins de l'escola.",
    images: ["/families1-infants.png"],
    type: "website",
  },
};

export default function FamiliesPlusLayout({ children }: { children: React.ReactNode }) {
  return children;
}
