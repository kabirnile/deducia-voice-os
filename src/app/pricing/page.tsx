import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { PricingClient } from "@/components/pricing/PricingClient";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { PRICING_VIDEOS, PRICING_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Flexible transparent pricing for Deducia Infrastructure, DED Studio, Deducia AI, Agent DED, and cloud APIs.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <PricingClient />
        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Showcase · 4 Videos</span>
            <h2 className="display-section mt-1">Included Across Tiers.</h2>
          </div>
          <SubpageVideoWall videos={PRICING_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="subtle">
          <GlassImageGallery items={PRICING_IMAGES} columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-6" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
