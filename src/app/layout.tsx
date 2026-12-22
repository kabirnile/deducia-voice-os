import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Geist_Mono } from "next/font/google";
import { DeduciaAIProvider } from "@/components/ai/DeduciaAIContext";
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
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://deducia.com"),
  title: {
    default: "Deducia — Intelligence in Motion · AI Voice OS",
    template: "%s | Deducia",
  },
  description:
    "Autonomous voice infrastructure, cinematic generative visuals, and instant AI answers — powered by Deducia Voice OS.",
  keywords: [
    "AI Voice OS",
    "Autonomous Voice Agents",
    "Realtime Speech Synthesis",
    "Cinematic AI",
    "WebRTC Voice Infrastructure",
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
    title: "Deducia — Intelligence in Motion · AI Voice OS",
    description:
      "Autonomous voice infrastructure, 50+ HD showcase reels, 220+ visual frames, and instant Gemini-powered AI answers.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Deducia — AI Voice OS & Cinematic Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deducia — Intelligence in Motion · AI Voice OS",
    description:
      "Autonomous voice infrastructure, generative visuals, and instant AI answers.",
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
        <DeduciaAIProvider>{children}</DeduciaAIProvider>
      </body>
    </html>
  );
}
