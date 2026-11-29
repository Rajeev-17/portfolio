import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: "Rajeev Singh — Web Developer",
  description: "Rajeev Singh is a web developer building full-stack products and exploring Web3 and generative AI.",
  applicationName: "Rajeev Singh Portfolio",
  openGraph: {
    title: "Rajeev Singh — Web Developer",
    description: "Full-stack web development, thoughtful interfaces, and experiments in AI.",
    type: "website",
    siteName: "Rajeev Singh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajeev Singh — Web Developer",
    description: "Full-stack web development, thoughtful interfaces, and experiments in AI.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f0f0f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${instrumentSerif.variable}`}>{children}</body>
    </html>
  );
}
