import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

// Distinctive display face for headings (self-hosted via next/font — no runtime
// Google request, no layout shift). Body stays on the system stack.
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-next",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Riad — Développeur web freelance · Casablanca",
  description:
    "Sites web rapides et modernes pour les commerces, cabinets et sociétés de Casablanca. La qualité d'une agence, un seul interlocuteur, un prix juste.",
  metadataBase: new URL("https://riad.dev"),
  openGraph: {
    title: "Riad — Développeur web freelance · Casablanca",
    description:
      "Sites web rapides et modernes pour les entreprises de Casablanca. La qualité d'une agence, un prix juste.",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={display.variable}>
      <body>{children}</body>
    </html>
  );
}
