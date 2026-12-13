import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loudo — Escola de Famílies",
  description:
    "Loudo és l'eina que estem creant perquè cada alumne avanci al seu ritme, amb un mestre que l'acompanya. Prototip en desenvolupament: ajuda'ns a construir-la.",
  openGraph: {
    title: "Loudo — Escola de Famílies",
    description: "L'eina que estem creant perquè cada alumne avanci al seu ritme. Prototip en desenvolupament.",
    images: ["/loudo/grup-avui.png"],
    type: "website",
  },
};

export default function LoudoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
