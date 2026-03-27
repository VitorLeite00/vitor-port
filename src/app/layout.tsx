import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vitor Leite | Desenvolvedor Front-End",
  description:
    "Portfólio de Vitor Leite — Desenvolvedor Front-End especializado em criar interfaces acessíveis, bonitas e funcionais com Next.js, TypeScript e Tailwind CSS.",
  keywords: [
    "Vitor Leite",
    "Desenvolvedor Front-End",
    "Next.js",
    "TypeScript",
    "React",
    "Tailwind CSS",
    "Portfólio",
  ],
  authors: [{ name: "Vitor Leite" }],
  openGraph: {
    title: "Vitor Leite | Desenvolvedor Front-End",
    description:
      "Criando interfaces acessíveis, bonitas e funcionais — transformando ideias em experiências digitais memoráveis.",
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
    <html
      lang="pt-BR"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
