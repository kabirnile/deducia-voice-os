import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { RESEARCH_ARTICLES } from "@/lib/content";
import { RESEARCH_VIDEOS, RESEARCH_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Research & Engineering",
  description:
    "Architecture notes, engineering essays, and systems research from Deducia, Inc.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <span className="eyebrow-mono">Deducia Research</span>
          <h1 className="display-mega mt-2">Systems &amp; Research.</h1>
          <p className="body-lead max-w-[680px] mt-2">
            Essays on autonomous software architecture, SaaS foundations, agent
            guardrails, and low-latency digital infrastructure.
          </p>
        </GridSection>

        <GridSection theme="subtle">
          <SubpageVideoWall
            videos={RESEARCH_VIDEOS}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            aspectOverride="aspect-video"
          />
        </GridSection>

        <GridSection theme="light" noPadding>
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.11]">
            {RESEARCH_ARTICLES.map((article) => (
              <article key={article.slug} id={article.slug} className="p-8 sm:p-10 space-y-5 scroll-mt-20">
                <div className="flex items-center justify-between text-[0.98rem] text-white/60">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="title-card text-white">{article.title}</h2>
                <p className="body-base">{article.summary}</p>
                <div className="space-y-4 pt-4 border-t border-white/[0.11] text-[1.12rem] text-white/75 leading-relaxed">
                  {article.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h3 className="font-semibold text-white mb-1">{sec.heading}</h3>
                      <p>{sec.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </GridSection>

        <GridSection theme="subtle">
          <div className="mb-8">
            <span className="eyebrow-mono">Research Archive · 50 Clean Frames</span>
            <h2 className="display-section mt-1">Visual Studies.</h2>
          </div>
          <GlassImageGallery
            items={RESEARCH_IMAGES}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
