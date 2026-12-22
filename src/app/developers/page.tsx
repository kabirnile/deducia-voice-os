import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { DeveloperAPIStage } from "@/components/home/DeveloperAPIStage";
import { EcosystemLogoWall } from "@/components/home/EcosystemLogoWall";
import { ClosingCTABanner } from "@/components/home/ClosingCTABanner";

export const metadata: Metadata = {
  title: "Developers & Core API",
  description:
    "Sub-75ms WebSocket, WebRTC, and REST infrastructure with strictly typed TypeScript and Python SDKs for building AI-native voice software.",
};

export default function DevelopersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <GridSection theme="light">
          <div className="max-w-[780px]">
            <span className="eyebrow-mono">Platform · Deducia Core API</span>
            <h1 className="display-mega text-[#0c0a09] mt-4">
              Programmable voice primitives built for systems engineers.
            </h1>
            <p className="body-lead text-[#4e4e4e] mt-6 max-w-[650px]">
              Persistent WebSocket audio streams, regional edge pinning,
              cryptographically signed webhooks, and transparent per-second
              observability — with zero vendor lock-in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/docs" variant="primary-black" size="lg">
                Open API Reference
              </ButtonLink>
              <ButtonLink href="/status" variant="secondary-white" size="lg">
                View Edge Status
              </ButtonLink>
            </div>
          </div>
        </GridSection>

        <DeveloperAPIStage />

        <GridSection theme="light" noPadding>
          <div className="px-5 sm:px-8 lg:px-12 py-12 border-b border-[#e5e5e5]">
            <span className="eyebrow-mono">Limits &amp; Throughput</span>
            <h2 className="display-sub text-[#0c0a09] mt-2">
              Predictable concurrency across every plan tier.
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#e5e5e5] bg-[#faf9f8] font-mono text-[11px] uppercase tracking-[0.06em] text-[#777169]">
                  <th className="px-6 py-3.5">Metric</th>
                  <th className="px-6 py-3.5">Sandbox</th>
                  <th className="px-6 py-3.5">Pay-As-You-Go</th>
                  <th className="px-6 py-3.5">Scale</th>
                  <th className="px-6 py-3.5">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5]">
                {[
                  ["Concurrent Voice Calls", "2", "25", "100", "Custom Dedicated"],
                  ["REST Requests / sec", "5", "40", "120", "Unlimited Pool"],
                  ["WebSocket Audio Streams", "2", "50", "250", "Custom"],
                  ["Zero-Retention Header", "—", "Optional", "Included", "Enforced Default"],
                  ["Edge Residency Pinning", "Auto", "US / EU / IN", "US / EU / IN", "Isolated VPC"],
                ].map((row) => (
                  <tr key={row[0]} className="hover:bg-[#faf9f8]">
                    <td className="px-6 py-4 font-medium text-[#0c0a09]">{row[0]}</td>
                    <td className="px-6 py-4 font-mono text-[12.5px] text-[#777169]">{row[1]}</td>
                    <td className="px-6 py-4 font-mono text-[12.5px] text-[#292524]">{row[2]}</td>
                    <td className="px-6 py-4 font-mono text-[12.5px] text-[#292524]">{row[3]}</td>
                    <td className="px-6 py-4 font-mono text-[12.5px] text-[#047857]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GridSection>

        <EcosystemLogoWall />
        <ClosingCTABanner />
      </main>
      <Footer />
    </div>
  );
}
