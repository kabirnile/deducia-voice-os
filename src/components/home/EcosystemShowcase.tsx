import React from "react";
import { ArrowUpRight } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { ECOSYSTEM_SITES } from "@/lib/products";

export function EcosystemShowcase() {
  return (
    <GridSection id="ecosystem" theme="dark" className="scroll-mt-16">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="eyebrow-mono">Connected Ecosystem · 22 Leading Platforms</span>
          <h2 className="display-section mt-1">Web &amp; Infrastructure Hub.</h2>
        </div>
        <p className="body-base max-w-[380px]">
          Direct gateways across Deducia products, messaging, design, commerce,
          and cloud runtimes.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {ECOSYSTEM_SITES.map((site) => (
          <a
            key={site.name}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl glass-surface p-4 flex flex-col justify-between min-h-[116px] hover:bg-white/[0.09] hover:border-white/30 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/18 text-white flex items-center justify-center font-script text-[1.15rem]">
                {site.glyph}
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-white transition-colors" />
            </div>
            <div className="pt-3">
              <p className="text-[1.2rem] font-semibold text-white leading-tight truncate">
                {site.name}
              </p>
              <p className="text-[0.92rem] text-white/55 truncate">
                {site.category}
              </p>
            </div>
          </a>
        ))}
      </div>
    </GridSection>
  );
}
