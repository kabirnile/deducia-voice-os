import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { RESEARCH_ARTICLES } from "@/lib/content";
import { ClosingCTABanner } from "@/components/home/ClosingCTABanner";

export const metadata: Metadata = {
  title: "Research Journal",
  description:
    "Technical essays and systems research from Deducia on sub-75ms turn-taking, voice operating systems, and deterministic agent guardrails.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <GridSection theme="light">
          <div className="max-w-[740px]">
            <span className="eyebrow-mono">Deducia Research &amp; Engineering</span>
            <h1 className="display-mega text-[#0c0a09] mt-4">
              Dispatches from the acoustic systems layer.
            </h1>
            <p className="body-lead text-[#4e4e4e] mt-5">
              Architecture notes, latency benchmarks, and safety papers on
              building reliable real-time voice operating systems.
            </p>
          </div>
        </GridSection>

        <GridSection theme="subtle" noPadding>
          <div className="divide-y divide-[#e5e5e5]">
            {RESEARCH_ARTICLES.map((article) => (
              <article
                key={article.slug}
                id={article.slug}
                className="scroll-mt-20 px-5 sm:px-8 lg:px-12 py-14 md:py-20 bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  <div className="lg:col-span-4 space-y-3">
                    <span className="inline-block font-mono text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#f5f3f1] text-[#292524]">
                      {article.category}
                    </span>
                    <div className="font-mono text-[12px] text-[#777169] space-y-1">
                      <p>{article.date}</p>
                      <p>{article.readTime}</p>
                      <p>{article.author}</p>
                    </div>
                  </div>
                  <div className="lg:col-span-8 max-w-[720px] space-y-6">
                    <h2 className="display-sub text-[#0c0a09]">
                      {article.title}
                    </h2>
                    <p className="body-lead text-[#4e4e4e]">{article.summary}</p>
                    <div className="space-y-6 pt-4 border-t border-[#e5e5e5]">
                      {article.sections.map((sec) => (
                        <div key={sec.heading} className="space-y-2">
                          <h3 className="text-[17px] font-medium text-[#0c0a09]">
                            {sec.heading}
                          </h3>
                          <p className="body-base text-[#4e4e4e]">{sec.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </GridSection>

        <ClosingCTABanner />
      </main>
      <Footer />
    </div>
  );
}
