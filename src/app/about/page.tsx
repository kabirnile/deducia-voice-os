import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SidewaysProductRail } from "@/components/home/SidewaysProductRail";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { ABOUT_VIDEOS, ABOUT_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "About Deducia, Inc.",
  description:
    "Founded by Kabir Hussain — building unified infrastructure for software, SaaS, AI agents, and digital products.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <span className="eyebrow-mono">About Deducia, Inc.</span>
          <h1 className="display-mega mt-2 max-w-[880px]">
            Built for Builders.
          </h1>
          <p className="body-lead max-w-[700px] mt-3">
            Founded by Kabir Hussain in Aligarh, India, Deducia crafts unified
            infrastructure spanning desktop creative tools (DED Studio), AI
            workspaces (Deducia AI), autonomous Windows agents (Agent DED), SaaS
            platforms, chatbots, and developer APIs.
          </p>
        </GridSection>

        <SidewaysProductRail />

        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Vision Showcase · 10 Clean Videos</span>
            <h2 className="display-section mt-1">Craft &amp; Precision.</h2>
          </div>
          <SubpageVideoWall
            videos={ABOUT_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Culture Archive · 50 Clean Frames</span>
            <h2 className="display-section mt-1">Spaces &amp; Perspectives.</h2>
          </div>
          <GlassImageGallery
            items={ABOUT_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
