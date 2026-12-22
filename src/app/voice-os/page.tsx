import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { VOICE_OS_VIDEOS, VOICE_OS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Voice OS Module",
  description:
    "Streaming speech synthesis and acoustic tools — one modular layer inside the broader Deducia Infrastructure platform.",
};

export default function VoiceOSPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Sub-Module · Deducia Infrastructure</span>
              <h1 className="display-mega mt-2">Voice OS Module.</h1>
              <p className="body-lead max-w-[660px] mt-2">
                Low-latency streaming audio and synthesis — integrated as one
                module alongside software, SaaS, AI agents, and desktop apps.
              </p>
            </div>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black font-semibold text-[1.12rem] w-fit shrink-0"
            >
              Open Module
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Module Showcase · 10 Clean Videos</span>
            <h2 className="display-section mt-1">Audio Systems in Motion.</h2>
          </div>
          <SubpageVideoWall
            videos={VOICE_OS_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Visual Gallery · 50 Clean Frames</span>
            <h2 className="display-section mt-1">Studio &amp; Acoustics.</h2>
          </div>
          <GlassImageGallery
            items={VOICE_OS_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
