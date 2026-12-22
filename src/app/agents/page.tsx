import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { AgentsOrchestration } from "@/components/home/AgentsOrchestration";
import { IndustrySolutions } from "@/components/home/IndustrySolutions";
import { ClosingCTABanner } from "@/components/home/ClosingCTABanner";

export const metadata: Metadata = {
  title: "Deducia Agents",
  description:
    "Deploy autonomous voice and chat agents with SIP/WebRTC telephony, visual workflow graphs, deterministic tool calling, and real-time guardrails.",
};

export default function AgentsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <GridSection theme="light">
          <div className="max-w-[780px]">
            <span className="eyebrow-mono">Product · Deducia Agents</span>
            <h1 className="display-mega text-[#0c0a09] mt-4">
              Autonomous voice agents that act within deterministic rules.
            </h1>
            <p className="body-lead text-[#4e4e4e] mt-6 max-w-[650px]">
              Go beyond prompt-and-pray voice bots. Deducia Agents fuses semantic
              turn-taking, signed webhook tools, pre-synthesis policy guardrails,
              and native SIP REFER human handoff into one auditable runtime.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/dashboard" variant="primary-black" size="lg">
                Build an Agent
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary-white" size="lg">
                Request Architecture Review
              </ButtonLink>
            </div>
          </div>
        </GridSection>

        <GridSection theme="subtle" noPadding>
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5]">
            {[
              { k: "< 75ms", v: "Target First-Byte Audio" },
              { k: "< 15ms", v: "Barge-In Cancellation" },
              { k: "TLS/SRTP", v: "Encrypted SIP Telephony" },
              { k: "BYO-LLM", v: "Bring Any Reasoning Model" },
            ].map((item) => (
              <div key={item.v} className="p-8 bg-white">
                <p className="font-display text-[30px] font-light tracking-[-0.03em] text-[#0c0a09]">
                  {item.k}
                </p>
                <p className="text-[13px] text-[#777169] mt-1">{item.v}</p>
              </div>
            ))}
          </div>
        </GridSection>

        <AgentsOrchestration />
        <IndustrySolutions />
        <ClosingCTABanner />
      </main>
      <Footer />
    </div>
  );
}
