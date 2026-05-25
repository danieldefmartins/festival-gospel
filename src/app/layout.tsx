import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Festival Gospel | 1a Edicao - Boston 2026",
  description:
    "Festival Gospel - Um evento de evangelismo para toda a familia. Musica, Palavra de Deus, ministracao e oracao. 8 de Agosto de 2026, TDM Church, Malden MA.",
  keywords: [
    "festival gospel",
    "gospel boston",
    "evento evangelico",
    "musica gospel",
    "TDM Church",
    "Malden MA",
  ],
  openGraph: {
    title: "Festival Gospel | 1a Edicao - Boston 2026",
    description:
      "Um evento de evangelismo para toda a familia. Musica, Palavra de Deus, ministracao e oracao.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geist.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
