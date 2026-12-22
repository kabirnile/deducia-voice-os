import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DocsPortalClient } from "@/components/docs/DocsPortalClient";

export const metadata: Metadata = {
  title: "API Documentation",
  description:
    "Interactive developer documentation for Deducia Voice OS, streaming WebSockets, autonomous agents, realtime ASR, and signed webhooks.",
};

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <DocsPortalClient />
      </main>
      <Footer />
    </div>
  );
}
