import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre el projecte — Escola de Famílies",
  description:
    "Per què neix Escola de Famílies, els tres focus del projecte, cap on anem i com contactar-nos.",
};

export default function ProjecteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
