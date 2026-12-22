import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { RESEARCH_ARTICLES } from "@/lib/content";
import { RESEARCH_PAGE_VIDEOS, RESEARCH_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Research Journal",
  description:
    "Visual dispatches and architecture essays on sub-75ms turn-taking, voice operating systems, and deterministic guardrails.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <span className="eyebrow-mono">Deducia Research</span>
          <h1 className="display-mega text-[#0c0a09] mt-3 max-w-[760px]">
            Visual dispatches from the systems layer.
          </h1>
        </GridSection>

        <GridSection theme="subtle">
          <SubpageVideoWall
            videos={RESEARCH_PAGE_VIDEOS}
            columns="grid-cols-1 md:grid-cols-3"
            aspectOverride="aspect-[4/3]"
          />
        </GridSection>

        <GridSection theme="light" noPadding>
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5]">
            {RESEARCH_ARTICLES.map((article) => (
              <article
                key={article.slug}
                id={article.slug}
                className="p-8 sm:p-10 space-y-5 scroll-mt-20"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[#777169]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="display-sub text-[#0c0a09]">{article.title}</h2>
                <p className="text-[14.5px] text-[#4e4e4e] leading-relaxed">
                  {article.summary}
                </p>
                <div className="space-y-3 pt-4 border-t border-[#e5e5e5] text-[13.5px] text-[#4e4e4e] leading-relaxed">
                  {article.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h3 className="font-medium text-[#0c0a09] mb-1">
                        {sec.heading}
                      </h3>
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
            <span className="eyebrow-mono">Research Archive · 30 Frames</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Visual experiments &amp; acoustics.
            </h2>
          </div>
          <GlassImageGallery
            items={RESEARCH_IMAGES}
            columns="grid-cols-2 sm:grid-cols-5 lg:grid-cols-6"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
