import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Per a famílies — Escola de Famílies",
  description:
    "Eines, recursos i espais per comprendre els vostres fills i filles i entendre l'escola: recursos sobre el mòbil, Families+1, el llibre Famílies que canvien escoles i FamilyAri.",
  openGraph: {
    title: "Per a famílies — Escola de Famílies",
    description: "Comprendre els fills i filles. Entendre l'escola.",
    images: ["/hero-familia-sofa.jpg"],
    type: "website",
  },
};

export default function FamiliesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
