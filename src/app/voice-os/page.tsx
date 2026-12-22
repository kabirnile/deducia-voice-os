import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { VoiceOSDeepDive } from "@/components/home/VoiceOSDeepDive";
import { ClosingCTABanner } from "@/components/home/ClosingCTABanner";
import { VOICE_PERSONAS } from "@/lib/content";
import { PastelOrb } from "@/components/ui/PastelOrb";

export const metadata: Metadata = {
  title: "Deducia Voice OS",
  description:
    "Studio-grade speech synthesis, inline prosody direction, consent-verified voice design, and sub-75ms streaming audio pipelines.",
};

export default function VoiceOSPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <GridSection theme="light">
          <div className="max-w-[780px]">
            <span className="eyebrow-mono">Product · Deducia Voice OS</span>
            <h1 className="display-mega text-[#0c0a09] mt-4">
              Expressive speech engineered at kernel latency.
            </h1>
            <p className="body-lead text-[#4e4e4e] mt-6 max-w-[640px]">
              Deducia Voice OS combines inline emotional direction, consistent
              cross-lingual timbre, real-time audio isolation, and adaptive Opus
              streaming into one deterministic synthesis runtime.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/dashboard" variant="primary-black" size="lg">
                Open Speech Studio
              </ButtonLink>
              <ButtonLink href="/docs#websockets" variant="secondary-white" size="lg">
                Read Streaming Specs
              </ButtonLink>
            </div>
          </div>
        </GridSection>

        {/* Signature Voice Library Showcase */}
        <GridSection theme="light" noPadding>
          <div className="px-5 sm:px-8 lg:px-12 py-12 border-b border-[#e5e5e5]">
            <span className="eyebrow-mono">Studio Voice Roster</span>
            <h2 className="display-sub text-[#0c0a09] mt-2">
              Six flagship calibrated personas ready on day one.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#e5e5e5] gap-px">
            {VOICE_PERSONAS.map((v) => (
              <div key={v.id} className="bg-white p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <PastelOrb size={38} gradient={v.orbGradient} />
                    <div>
                      <h3 className="text-[16px] font-medium text-[#0c0a09]">
                        {v.name}
                      </h3>
                      <p className="text-[12.5px] text-[#777169]">{v.role}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[#f5f3f1] text-[#292524]">
                    {v.latencyLabel}
                  </span>
                </div>
                <p className="text-[13.5px] text-[#4e4e4e] leading-relaxed">
                  {v.sampleLine}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#e5e5e5]">
                  <span className="font-mono text-[10.5px] text-[#777169] mr-2">
                    {v.accent}
                  </span>
                  {v.languages.map((l) => (
                    <span
                      key={l}
                      className="px-2 py-0.5 rounded bg-[#faf9f8] border border-[#e5e5e5] font-mono text-[10px] text-[#4e4e4e]"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GridSection>

        <VoiceOSDeepDive />
        <ClosingCTABanner />
      </main>
      <Footer />
    </div>
  );
}
