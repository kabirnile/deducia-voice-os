"use client";

import React, { useState } from "react";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { API_CODE_SAMPLES } from "@/lib/content";
import { cn } from "@/lib/utils";

type LangTab = "typescript" | "python" | "curl";

const BENCHMARK_STRIP = [
  {
    model: "Deducia Flash 2.0",
    badge: "~68ms TTFA",
    desc: "Engineered for real-time telephony, conversational agents, and instant barge-in recovery.",
  },
  {
    model: "Deducia Neural Core",
    badge: "30+ Languages",
    desc: "Studio-grade cadence, breathing micro-pauses, and fine-grained prosody fidelity.",
  },
  {
    model: "Deducia Transcribe Live",
    badge: "Realtime ASR",
    desc: "Word-level timestamps, speaker diarization, and noise-resilient streaming transcription.",
  },
];

export function DeveloperAPIStage() {
  const [activeEndpointId, setActiveEndpointId] = useState(
    API_CODE_SAMPLES[0].id
  );
  const [lang, setLang] = useState<LangTab>("typescript");

  const activeSample =
    API_CODE_SAMPLES.find((s) => s.id === activeEndpointId) ||
    API_CODE_SAMPLES[0];

  return (
    <GridSection theme="dark" noPadding>
      {/* Header Band */}
      <div className="px-5 sm:px-8 lg:px-12 py-16 md:py-24 border-b border-white/[0.14]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#a8a29e]">
              03 / Deducia Core API &amp; SDKs
            </span>
            <h2 className="display-section text-white mt-3">
              Or build anything on an ultra-low-latency voice kernel.
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="body-base text-[#a8a29e]">
              Drop-in WebSocket audio streaming, native WebRTC agent rooms, and
              strictly typed SDKs. Bring your own LLM, your own vector database,
              and your own cloud.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/docs" variant="dark-white" size="md">
                Explore Developer Docs
              </ButtonLink>
              <ButtonLink href="/dashboard" variant="dark-outline" size="md">
                Generate API Key
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Tab Code Workbench bordered by crisp white hairlines */}
      <div className="px-5 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="rounded-2xl border border-white/[0.18] bg-[#141210] overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.14]">
          {/* Left Panel: API Endpoint Selector */}
          <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col gap-1.5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/45 px-3 py-2">
              Endpoints
            </span>
            {API_CODE_SAMPLES.map((sample) => {
              const active = sample.id === activeEndpointId;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setActiveEndpointId(sample.id)}
                  className={cn(
                    "text-left p-3.5 rounded-xl border transition-all cursor-pointer",
                    active
                      ? "bg-white/[0.08] border-white/[0.24] text-white"
                      : "bg-transparent border-transparent text-white/65 hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-medium">
                      {sample.label}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.1] text-white/80">
                      {sample.method}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-white/45 mt-1 truncate">
                    {sample.endpoint}
                  </p>
                  {active && (
                    <p className="text-[12.5px] text-white/70 mt-2 leading-relaxed">
                      {sample.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Panel: Syntax-Highlighted CodeWindow */}
          <div className="lg:col-span-8 p-4 sm:p-6 bg-[#0c0a09]">
            <CodeWindow
              title={`${activeSample.method} wss://api.deducia.com${activeSample.endpoint}`.replace(
                "POST wss://",
                "POST https://"
              )}
              language={lang}
              code={activeSample[lang]}
              theme="dark"
              headerRight={
                <div className="inline-flex rounded-full bg-white/[0.07] p-0.5 border border-white/[0.1]">
                  {(["typescript", "python", "curl"] as LangTab[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLang(l)}
                      className={cn(
                        "px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
                        lang === l
                          ? "bg-white text-[#0c0a09] font-medium"
                          : "text-white/65 hover:text-white"
                      )}
                    >
                      {l === "typescript"
                        ? "TS"
                        : l === "python"
                        ? "Python"
                        : "cURL"}
                    </button>
                  ))}
                </div>
              }
            />
          </div>
        </div>
      </div>

      {/* Bottom 3-Column White-Hairline Model Benchmark Strip */}
      <div className="border-t border-white/[0.14] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.14]">
        {BENCHMARK_STRIP.map((item) => (
          <div key={item.model} className="px-6 sm:px-8 lg:px-10 py-10">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[16px] font-medium text-white tracking-[-0.01em]">
                {item.model}
              </h3>
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/[0.2] text-white/85 whitespace-nowrap">
                {item.badge}
              </span>
            </div>
            <p className="text-[14px] text-[#a8a29e] leading-[1.6] mt-3">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </GridSection>
  );
}
