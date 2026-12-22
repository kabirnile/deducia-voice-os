"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Fingerprint, Lock, ExternalLink, Sparkles } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { API_CODE_SAMPLES } from "@/lib/content";
import { DARK_STAGE_VIDEOS, CLOSING_CTA_VIDEOS } from "@/lib/mediaManifest";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

type LangTab = "typescript" | "python" | "curl";

export function DarkStageAndClosing() {
  const { openAIChat } = useDeduciaAI();
  const [endpointId, setEndpointId] = useState(API_CODE_SAMPLES[0].id);
  const [lang, setLang] = useState<LangTab>("typescript");
  const [ctaIdx, setCtaIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setCtaIdx((i) => (i + 1) % CLOSING_CTA_VIDEOS.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  const sample =
    API_CODE_SAMPLES.find((s) => s.id === endpointId) || API_CODE_SAMPLES[0];

  return (
    <>
      {/* BAND 7: Dark Obsidian Core API Stage w/ 2 Ambient Background Video Loops & White Hairlines */}
      <GridSection theme="dark" noPadding className="relative overflow-hidden">
        {/* Subtle dual ambient background loops */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-1 md:grid-cols-2 opacity-22">
          {DARK_STAGE_VIDEOS.map((vid) => (
            <div key={vid.id} className="relative overflow-hidden">
              <img src={vid.poster} alt="" className="w-full h-full object-cover" />
              <video
                src={vid.src}
                poster={vid.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c0a09]/85 via-[#0c0a09]/76 to-[#0c0a09]/92" />

        <div className="relative z-10 px-5 sm:px-8 lg:px-12 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-white/60">
                05 / Core API &amp; SDKs
              </span>
              <h2 className="display-section text-white mt-2">
                Ultra-low-latency voice kernel.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-[#0c0a09] text-[13.5px] font-medium hover:bg-[#f0f0f0]"
              >
                Open App Console
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => openAIChat("Write a minimal TypeScript streaming audio example for Deducia Voice OS.", "Voice OS Architect")}
                className="glass-pill inline-flex items-center gap-2 h-10 px-5 rounded-full text-[13.5px] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#bae6fd]" />
                Ask AI Architect
              </button>
            </div>
          </div>

          {/* Glassmorphic Code Workbench bordered by crisp 1px white hairlines */}
          <div className="rounded-2xl border border-white/20 bg-black/55 backdrop-blur-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/14">
            <div className="lg:col-span-4 p-4 space-y-1.5">
              {API_CODE_SAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEndpointId(item.id)}
                  className={cn(
                    "w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer",
                    endpointId === item.id
                      ? "bg-white/10 border-white/25 text-white"
                      : "border-transparent text-white/60 hover:text-white hover:bg-white/[0.05]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-medium">{item.label}</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10">
                      {item.method}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-white/45 mt-1 truncate">
                    {item.endpoint}
                  </p>
                </button>
              ))}
            </div>
            <div className="lg:col-span-8 p-4 sm:p-5">
              <CodeWindow
                title={`${sample.method} ${sample.endpoint}`}
                language={lang}
                code={sample[lang]}
                theme="dark"
                headerRight={
                  <div className="inline-flex rounded-full bg-white/[0.08] p-0.5 border border-white/15">
                    {(["typescript", "python", "curl"] as LangTab[]).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setLang(l)}
                        className={cn(
                          "px-2.5 py-1 rounded-full font-mono text-[11px] cursor-pointer",
                          lang === l ? "bg-white text-[#0c0a09] font-medium" : "text-white/65"
                        )}
                      >
                        {l === "typescript" ? "TS" : l === "python" ? "Py" : "cURL"}
                      </button>
                    ))}
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </GridSection>

      {/* BAND 8: Compact 3-Column Safety, Provenance & Global Edge Strip */}
      <GridSection theme="light" noPadding>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5]">
          {[
            { icon: ShieldCheck, title: "Deterministic Guardrails", meta: "Pre-synthesis policy gate" },
            { icon: Fingerprint, title: "Consent & Provenance", meta: "India IT Rules 2026 aligned" },
            { icon: Lock, title: "Zero-Retention Mesh", meta: "IN · EU · US residency" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-8 sm:p-10 flex items-center gap-4 bg-white">
                <span className="w-11 h-11 rounded-2xl bg-[#f5f3f1] border border-black/[0.05] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#0c0a09]" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-[16px] font-medium text-[#0c0a09]">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[#777169] mt-0.5 uppercase tracking-[0.06em]">
                    {item.meta}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </GridSection>

      {/* BAND 9: Full-Bleed Closing Video CTA Banner (2 Ambient Crossfading Videos) */}
      <section className="relative w-full overflow-hidden bg-[#08080a] text-white border-b border-white/14">
        <div className="pointer-events-none absolute inset-0">
          {CLOSING_CTA_VIDEOS.map((vid, idx) => (
            <div
              key={vid.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                idx === ctaIdx ? "opacity-100" : "opacity-0"
              )}
            >
              <img src={vid.poster} alt="" className="w-full h-full object-cover" />
              <video
                src={vid.src}
                poster={vid.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/48 to-black/72" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto border-x border-white/14 px-5 sm:px-8 lg:px-12 py-24 md:py-32 text-center">
          <div className="max-w-[660px] mx-auto rounded-[28px] glass-dark p-8 sm:p-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#bae6fd]">
              Deducia Cloud Workspace
            </span>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-light tracking-[-0.04em] leading-[1.03] text-white mt-3">
              Create without boundaries.
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-[#0c0a09] text-[14.5px] font-medium hover:bg-[#f0f0f0] transition-colors"
              >
                Launch app.deducia.com
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openAIChat()}
                className="glass-pill inline-flex items-center gap-2 h-11 px-6 rounded-full text-[14.5px] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#bae6fd]" />
                Ask Deducia AI
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
