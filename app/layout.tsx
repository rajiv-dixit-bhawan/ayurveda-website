import type { Metadata } from "next";
import { Inter, Fraunces, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rajiv Dixit Ayurveda Centre — Premium Ayurvedic Wellness Since 1990 | Roorkee",
  description:
    "Swargiya Rajiv Dixit Ji ke vicharon se prerit — Shuddh Shilajit, Safed Musli & Ashwagandha ka premium Ayurvedic formulation. COD available. Since 1990.",
  keywords: "Rajiv Dixit Ayurveda, Shilajit, Safed Musli, Ashwagandha, Ayurvedic wellness, COD, Roorkee",
  openGraph: {
    title: "Rajiv Dixit Ayurveda Centre — Premium Ayurvedic Wellness",
    description:
      "Shuddh jadi-bootiyon ka premium mishran — Shilajit, Safed Musli, Ashwagandha. COD available pan-India.",
    type: "website",
    siteName: "Rajiv Dixit Ayurveda Centre",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${notoDevanagari.variable}`}>
      <body>{children}</body>
    </html>
  );
}
