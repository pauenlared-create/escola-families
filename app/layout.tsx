import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import SiteFooter from "@/components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Adreça base per a les imatges que es veuen en compartir un enllaç.
  metadataBase: new URL("https://www.escoladefamilies.cat"),
  title: "Escola de Famílies — Comprendre per connectar",
  description:
    "Escola de Famílies crea programes, eines i espais perquè infants, famílies i escoles es coneguin, es parlin i caminin junts. Descobreix Families+1, el llibre Famílies que canvien escoles i els nostres recursos.",
  openGraph: {
    title: "Escola de Famílies — Comprendre per connectar",
    description:
      "Programes, eines i espais perquè infants, famílies i escoles caminin junts.",
    images: ["/escola-familia-alumna.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ca"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
