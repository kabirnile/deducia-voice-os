import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { PricingClient } from "@/components/pricing/PricingClient";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { PRICING_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pay-as-you-go and enterprise pricing for Deducia Voice OS, autonomous agents, and streaming speech APIs.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <PricingClient />
        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Showcase Preview · 14 Frames</span>
            <h2 className="display-sub text-[#0c0a09] mt-2">
              Output quality included on every tier.
            </h2>
          </div>
          <GlassImageGallery
            items={PRICING_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
