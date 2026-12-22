import type { Metadata, Viewport } from "next";
import { Dancing_Script, Cormorant_Garamond, IBM_Plex_Mono } from "next/font/google";
import { DeduciaAIProvider } from "@/components/ai/DeduciaAIContext";
import "./globals.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-script",
  display: "swap",
});

const cormorantItalic = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cursive",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://deducia.com"),
  title: {
    default: "Deducia — Infrastructure for Software, SaaS, AI Agents & Digital Products",
    template: "%s | Deducia",
  },
  description:
    "Deducia, Inc. builds unified infrastructure for software, desktop applications, enterprise SaaS, autonomous AI agents, chatbots, developer APIs, and digital products — including DED Studio, Deducia AI, and Agent DED.",
  keywords: [
    "Deducia",
    "Deducia Infrastructure",
    "DED Studio",
    "Deducia AI",
    "Agent DED",
    "AI Agents",
    "SaaS Infrastructure",
    "Software Infrastructure",
    "Autonomous Systems",
  ],
  authors: [{ name: "Deducia, Inc.", url: "https://deducia.com" }],
  creator: "Deducia, Inc.",
  publisher: "Deducia, Inc.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://deducia.com",
    siteName: "Deducia",
    title: "Deducia — Infrastructure for Software, SaaS, AI Agents & Digital Products",
    description:
      "Pure dark luxury infrastructure hub showcasing 100 clean HD videos, 500 enterprise images, DED Studio, Deducia AI, and Agent DED.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Deducia — Infrastructure for Software, SaaS, AI Agents & Digital Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deducia — Infrastructure for Software, SaaS, AI Agents & Digital Products",
    description:
      "Software, enterprise SaaS, AI agents, chatbots, and digital products by Deducia, Inc.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dancingScript.variable} ${cormorantItalic.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#000000] text-white antialiased overflow-x-clip">
        <DeduciaAIProvider>{children}</DeduciaAIProvider>
      </body>
    </html>
  );
}
