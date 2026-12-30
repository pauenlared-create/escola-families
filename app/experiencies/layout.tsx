import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Escoles que inspiren — Escola de Famílies",
  description:
    "Com podria ser una escola que atengui cada infant: un matí a l'escola de la Tina, l'escola imaginada del llibre. I si la vostra ja ho fa, expliqueu-nos-ho.",
  openGraph: {
    title: "Escoles que inspiren — Famílies que canvien escoles",
    description:
      "Un matí a l'escola de la Tina: com podria ser una escola que atengui cada infant.",
    images: ["/aula-espais.jpg"],
    type: "website",
  },
};

export default function ExperienciesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
