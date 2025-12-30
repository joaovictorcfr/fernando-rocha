import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import "./globals.css";

export const metadata: Metadata = {
  title: "Fernando Rocha | Barbearia moderna em sua cidade",
  description:
    "Barbearia moderna com ambiente aconchegante, cortes masculinos, barba e cuidados especiais. Agende seu horário e viva a experiência Barber Studio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
