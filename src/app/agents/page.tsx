import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { AGENTS_VIDEOS, AGENTS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "AI Chatbots & Autonomous Agents",
  description:
    "Autonomous agents, Agent DED for Windows, and omnichannel chatbots powered by Deducia Infrastructure.",
};

export default function AgentsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Deducia Agents &amp; Automation</span>
              <h1 className="display-mega mt-2">Autonomous Agents.</h1>
              <p className="body-lead max-w-[680px] mt-2">
                Chatbots, workflow runners, messaging automation, and Agent DED
                for Windows — unified under strict deterministic guardrails.
              </p>
            </div>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black font-semibold text-[1.12rem] w-fit shrink-0"
            >
              Launch Agent Console
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Agent Showcase · 10 Clean Videos</span>
            <h2 className="display-section mt-1">Automation Reels.</h2>
          </div>
          <SubpageVideoWall
            videos={AGENTS_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Visual Blueprints · 50 Clean Frames</span>
            <h2 className="display-section mt-1">Workflow Architecture.</h2>
          </div>
          <GlassImageGallery
            items={AGENTS_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
