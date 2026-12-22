import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { DocsPortalClient } from "@/components/docs/DocsPortalClient";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { DOCS_VIDEOS, DOCS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "API Documentation",
  description: "Developer reference for Deducia Infrastructure APIs, SDKs, agents, and webhooks.",
};

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <DocsPortalClient />
        <GridSection theme="subtle">
          <SubpageVideoWall videos={DOCS_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="light">
          <GlassImageGallery items={DOCS_IMAGES} columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-6" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
