import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { AgentsOrchestration } from "@/components/home/AgentsOrchestration";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { AGENTS_PAGE_VIDEOS, AGENTS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Deducia Agents",
  description:
    "Autonomous voice and chat orchestration over WebRTC & SIP with deterministic guardrails and visual workflow graphs.",
};

export default function AgentsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Platform · Deducia Agents</span>
              <h1 className="display-mega text-[#0c0a09] mt-3 max-w-[780px]">
                Agents that listen, verify, and act.
              </h1>
            </div>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#0c0a09] text-white text-[14px] font-medium hover:bg-[#292524] shrink-0 w-fit"
            >
              Build in app.deducia.com
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Agent Showcases · 4 Reels</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Autonomous motion flows.
            </h2>
          </div>
          <SubpageVideoWall
            videos={AGENTS_PAGE_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <AgentsOrchestration />

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Blueprint Gallery · 28 Frames</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Visual workflow aesthetics.
            </h2>
          </div>
          <GlassImageGallery
            items={AGENTS_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
