import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { DEVELOPERS_VIDEOS, DEVELOPERS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "SaaS & Developer Infrastructure",
  description:
    "Cloud runtimes, typed SDKs, API gateways, and enterprise SaaS foundations by Deducia, Inc.",
};

export default function DevelopersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Deducia Core Infrastructure</span>
              <h1 className="display-mega mt-2">SaaS &amp; Developer APIs.</h1>
              <p className="body-lead max-w-[660px] mt-2">
                Programmable APIs, multi-tenant cloud foundations, webhooks, and
                typed SDKs engineered for durable software products.
              </p>
            </div>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black font-semibold text-[1.12rem] w-fit shrink-0"
            >
              Open Console
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-10 max-w-[820px]">
            <CodeWindow
              title="npm install @deducia/sdk"
              language="typescript"
              code={`import { Deducia } from "@deducia/sdk";

const client = new Deducia({ apiKey: process.env.DEDUCIA_API_KEY });

const runtime = await client.saas.deploy({
  project: "enterprise-platform",
  modules: ["auth", "agents", "workflows", "audio"],
  regions: ["ap-south-1", "us-east-1", "eu-central-1"],
});

console.log(runtime.url);`}
            />
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Engineering Reels · 10 Clean Videos</span>
            <h2 className="display-section mt-1">Infrastructure in Motion.</h2>
          </div>
          <SubpageVideoWall
            videos={DEVELOPERS_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <GridSection theme="light">
          <div className="mb-8">
            <span className="eyebrow-mono">Systems Gallery · 50 Clean Frames</span>
            <h2 className="display-section mt-1">Hardware &amp; Cloud Craft.</h2>
          </div>
          <GlassImageGallery
            items={DEVELOPERS_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
