import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://deducia.com"),
  title: {
    default: "Deducia — The AI Voice OS for Autonomous Agents",
    template: "%s | Deducia",
  },
  description:
    "Build, orchestrate, and deploy human-grade voice agents and real-time audio pipelines from one unified agentic operating system — engineered for sub-75ms latency, expressive speech, and deterministic tool execution.",
  keywords: [
    "AI Voice OS",
    "Autonomous Voice Agents",
    "Realtime Speech Synthesis",
    "WebRTC Voice Infrastructure",
    "SIP Telephony AI",
    "Agentic Audio Platform",
    "Deducia",
  ],
  authors: [{ name: "Deducia, Inc.", url: "https://deducia.com" }],
  creator: "Deducia, Inc.",
  publisher: "Deducia, Inc.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://deducia.com",
    siteName: "Deducia",
    title: "Deducia — The AI Voice OS for Autonomous Agents",
    description:
      "Human-grade voice synthesis, autonomous agentic orchestration, and sub-75ms streaming audio APIs in one operating system.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Deducia — AI Voice OS & Autonomous Agentic Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deducia — The AI Voice OS for Autonomous Agents",
    description:
      "Build, orchestrate, and deploy human-grade voice agents and real-time audio pipelines from one unified agentic operating system.",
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
      className={`${dmSans.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#0c0a09] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
