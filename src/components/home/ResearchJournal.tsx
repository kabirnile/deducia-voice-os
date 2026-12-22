import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { RESEARCH_ARTICLES } from "@/lib/content";

function AbstractAcousticArt({
  accent,
}: {
  accent: "sky" | "lavender" | "peach";
}) {
  const palette =
    accent === "sky"
      ? { bg: "#f0f9ff", stroke: "#0284c7", orb: "#bae6fd" }
      : accent === "lavender"
      ? { bg: "#f5f3ff", stroke: "#6d28d9", orb: "#c8b8e0" }
      : { bg: "#fff7ed", stroke: "#c2410c", orb: "#f4c5a8" };

  return (
    <div
      className="relative h-44 w-full overflow-hidden border-b border-[#e5e5e5]"
      style={{ backgroundColor: palette.bg }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-44 h-44 rounded-full blur-2xl opacity-70"
        style={{ backgroundColor: palette.orb }}
      />
      <svg
        viewBox="0 0 360 160"
        className="relative z-10 w-full h-full"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M0,${80 + (i - 2) * 14} C90,${35 + i * 18} 180,${125 - i * 15} 270,${
              42 + i * 14
            } C315,${62 + i * 5} 340,${76 + i * 3} 360,${80 + (i - 2) * 10}`}
            fill="none"
            stroke={palette.stroke}
            strokeOpacity={0.18 + i * 0.1}
            strokeWidth={1.3}
          />
        ))}
      </svg>
    </div>
  );
}

export function ResearchJournal() {
  return (
    <GridSection theme="subtle">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <span className="eyebrow-mono">Engineering &amp; Research</span>
          <h2 className="display-section text-[#0c0a09] mt-3">
            Latest from Deducia Research
          </h2>
        </div>
        <Link
          href="/research"
          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0c0a09] hover:underline shrink-0"
        >
          View all dispatches
          <ArrowRight
            className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {RESEARCH_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/research#${article.slug}`}
            className="group rounded-2xl surface-editorial-card overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all duration-200"
          >
            <AbstractAcousticArt accent={article.accent} />
            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[#777169]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.015em] text-[#0c0a09] mt-3 group-hover:text-[#1d4ed8] transition-colors">
                  {article.title}
                </h3>
                <p className="text-[13.5px] text-[#777169] leading-[1.6] mt-2.5">
                  {article.summary}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-[#e5e5e5] text-[12.5px] text-[#4e4e4e]">
                <span>{article.date}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#0c0a09]">
                  Read dispatch
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </GridSection>
  );
}
