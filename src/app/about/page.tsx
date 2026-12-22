import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingCTABanner } from "@/components/home/ClosingCTABanner";

export const metadata: Metadata = {
  title: "About Deducia",
  description:
    "Deducia, Inc. builds the AI Voice OS and autonomous agentic infrastructure platform engineered for natural speech and deterministic reliability.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <GridSection theme="light">
          <div className="max-w-[780px]">
            <span className="eyebrow-mono">About Deducia, Inc.</span>
            <h1 className="display-mega text-[#0c0a09] mt-4">
              Voice is the oldest interface. We are building its operating
              system.
            </h1>
            <p className="body-lead text-[#4e4e4e] mt-6 max-w-[660px]">
              For decades, software forced people to adapt to menus, forms, and
              hold queues. Deducia exists to turn voice into a deterministic,
              ultra-low-latency computing primitive — uniting natural human
              presence with verifiable agentic execution.
            </p>
          </div>
        </GridSection>

        <GridSection theme="subtle" noPadding>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5]">
            {[
              {
                num: "01",
                title: "Architectural Restraint",
                body: "We favor clean protocols, deterministic state machines, and sub-75ms edge routing over bloated wrappers and fragile demo chains.",
              },
              {
                num: "02",
                title: "Honest Infrastructure",
                body: "We publish clear architecture specs, label reference blueprints honestly, and treat consent, disclosure, and provenance as non-negotiable defaults.",
              },
              {
                num: "03",
                title: "Global & Sovereign Ready",
                body: "Built from India for global engineering teams — with multilingual fidelity, regional data residency options, and pay-as-you-go accessibility.",
              },
            ].map((p) => (
              <div key={p.num} className="p-8 sm:p-10 bg-white space-y-3">
                <span className="font-mono text-[11px] text-[#777169]">
                  PRINCIPLE {p.num}
                </span>
                <h2 className="title-card text-[#0c0a09]">{p.title}</h2>
                <p className="text-[14.5px] text-[#4e4e4e] leading-[1.65]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </GridSection>

        <GridSection theme="light">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="eyebrow-mono">Company Thesis</span>
              <h2 className="display-sub text-[#0c0a09] mt-2">
                Why we unify synthesis, listening, and tool orchestration.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 body-base text-[#4e4e4e]">
              <p>
                Most voice AI failures happen in the gaps between vendors: a
                stalled ASR handoff, a silent webhook timeout, an unchecked tool
                call, or an awkward 1.2-second pause after a caller interrupts.
              </p>
              <p>
                Deducia collapses those layers into one cohesive runtime — so
                startups and enterprise engineering teams can deploy trustworthy
                voice agents in days without sacrificing latency, safety, or
                control over their chosen LLMs and telephony carriers.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="primary-black" size="md">
                  Connect with Our Team
                </ButtonLink>
                <ButtonLink href="/security" variant="secondary-white" size="md">
                  Explore Trust Center
                </ButtonLink>
              </div>
            </div>
          </div>
        </GridSection>

        <ClosingCTABanner />
      </main>
      <Footer />
    </div>
  );
}
