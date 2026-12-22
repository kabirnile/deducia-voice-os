import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { ABOUT_PAGE_VIDEOS, ABOUT_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "About Deducia",
  description:
    "Deducia, Inc. builds the AI Voice OS and cinematic agentic infrastructure platform engineered for natural speech and instant intelligence.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <span className="eyebrow-mono">About Deducia, Inc.</span>
          <h1 className="display-mega text-[#0c0a09] mt-3 max-w-[820px]">
            Voice is the oldest interface. We build its operating system.
          </h1>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Brand Vision · 3 Films</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Precision meets human warmth.
            </h2>
          </div>
          <SubpageVideoWall
            videos={ABOUT_PAGE_VIDEOS}
            columns="grid-cols-1 md:grid-cols-3"
            aspectOverride="aspect-[4/3]"
          />
        </GridSection>

        <GridSection theme="light" noPadding>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5]">
            {[
              { num: "01", title: "Restraint", body: "Zero bloat. Whisper-thin typography, sub-75ms pipelines, and honest specs." },
              { num: "02", title: "Trust", body: "Consent-first voice profiles, clear AI disclosure, and zero-retention controls." },
              { num: "03", title: "Reach", body: "Built from India for global teams across Virginia, Frankfurt, Mumbai, Singapore, and Tokyo." },
            ].map((p) => (
              <div key={p.num} className="p-8 sm:p-10 space-y-2">
                <span className="font-mono text-[11px] text-[#777169]">0{p.num.slice(-1)}</span>
                <h2 className="display-sub text-[#0c0a09]">{p.title}</h2>
                <p className="text-[14.5px] text-[#4e4e4e] leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Culture &amp; Architecture · 26 Frames</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Visual identity archive.
            </h2>
          </div>
          <GlassImageGallery
            items={ABOUT_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-6"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
