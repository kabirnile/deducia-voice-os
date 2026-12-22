import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PricingClient } from "@/components/pricing/PricingClient";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pay-as-you-go and enterprise pricing for Deducia Voice OS, autonomous agents, and streaming speech APIs.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PricingClient />
      </main>
      <Footer />
    </div>
  );
}
