import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { InteractiveOrbStudio } from "@/components/home/InteractiveOrbStudio";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { VOICE_OS_PAGE_VIDEOS, VOICE_OS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Deducia Voice OS",
  description:
    "Expressive speech synthesis, 3D textured orb studio, cinema reel showcase, and sub-75ms streaming audio pipelines.",
};

export default function VoiceOSPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Platform · Deducia Voice OS</span>
              <h1 className="display-mega text-[#0c0a09] mt-3 max-w-[780px]">
                Expressive speech at kernel latency.
              </h1>
            </div>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#0c0a09] text-white text-[14px] font-medium hover:bg-[#292524] shrink-0 w-fit"
            >
              Launch Voice Studio
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </GridSection>

        <InteractiveOrbStudio />

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Cinema Showcase · 6 Reels</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Voice directed in motion.
            </h2>
          </div>
          <SubpageVideoWall
            videos={VOICE_OS_PAGE_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            aspectOverride="aspect-[4/3]"
          />
        </GridSection>

        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Acoustic Lookbook · 32 Frames</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Studio atmosphere &amp; cadence.
            </h2>
          </div>
          <GlassImageGallery
            items={VOICE_OS_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
