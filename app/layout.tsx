import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://zurc.app"),
  title: "Rhuan Cruz",
  description:
    "Software engineer in Brazil. Tech lead at Opus Hub, founder of Kleos, and builder of AI agents, iOS and macOS apps.",
  openGraph: {
    title: "Rhuan Cruz",
    description: "Software engineer in Brazil building AI agents and apps.",
    url: "https://zurc.app",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f5f5f5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
