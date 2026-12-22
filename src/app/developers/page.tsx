import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { DarkStageAndClosing } from "@/components/home/DarkStageAndClosing";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { DEVELOPERS_PAGE_VIDEOS, DEVELOPERS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Developers & Core API",
  description:
    "Sub-75ms WebSocket, WebRTC, and REST voice infrastructure with typed TypeScript and Python SDKs.",
};

export default function DevelopersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Platform · Core API</span>
              <h1 className="display-mega text-[#0c0a09] mt-3 max-w-[780px]">
                Programmable voice kernels.
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/docs" variant="secondary-white" size="lg">
                Read Docs
              </ButtonLink>
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#0c0a09] text-white text-[14.5px] font-medium hover:bg-[#292524]"
              >
                Open Console
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <SubpageVideoWall
            videos={DEVELOPERS_PAGE_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Architecture Visuals · 20 Frames</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Edge systems &amp; studio hardware.
            </h2>
          </div>
          <GlassImageGallery
            items={DEVELOPERS_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          />
        </GridSection>

        <DarkStageAndClosing />
      </main>
      <Footer />
    </div>
  );
}
