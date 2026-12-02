import type { Metadata } from "next";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// só para o comprovante: é a letra da impressora térmica
const receipt = Spline_Sans_Mono({
  variable: "--font-receipt",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "José Cicero Da Silva Neto | Desenvolvedor Full Stack",
  description:
    "Desenvolvedor full stack júnior (Django + Next.js). Sistemas em produção para o comércio: agenda de barbearia, fechamento de caixa e RH.",
  keywords: [
    "desenvolvedor",
    "full stack",
    "react",
    "next.js",
    "django",
    "python",
    "portfolio",
  ],
  authors: [{ name: "José Cicero Da Silva Neto" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${grotesk.variable} ${receipt.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
