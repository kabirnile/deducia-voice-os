import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { EDGE_REGIONS } from "@/lib/content";
import { STATUS_VIDEOS, STATUS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "System Status",
  description: "Operational status and latency metrics across Deducia Infrastructure.",
};

const SERVICES = [
  { name: "Deducia Cloud & API Core", uptime: "99.99%" },
  { name: "DED Studio Services", uptime: "99.98%" },
  { name: "Deducia AI & Agent Runtime", uptime: "99.97%" },
  { name: "Voice OS Audio Module", uptime: "99.98%" },
  { name: "app.deducia.com Rollout Gateway", uptime: "Provisioning" },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Live Status</span>
              <h1 className="display-mega mt-2">All Systems Operational.</h1>
            </div>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2 text-[1.12rem]">
              <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
              99.98% Composite
            </div>
          </div>
        </GridSection>
        <GridSection theme="subtle" noPadding>
          <div className="divide-y divide-white/[0.11]">
            {SERVICES.map((svc) => (
              <div key={svc.name} className="px-6 sm:px-10 py-6 space-y-3">
                <div className="flex flex-wrap justify-between gap-3 text-[1.28rem]">
                  <span className="text-white">{svc.name}</span>
                  <span className="text-[#34d399]">{svc.uptime}</span>
                </div>
                <div className="flex gap-[3px] h-5">
                  {Array.from({ length: 48 }, (_, i) => (
                    <span key={i} className="flex-1 h-full rounded-[2px] bg-[#10b981]/75" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GridSection>
        <GridSection theme="light">
          <div className="overflow-x-auto rounded-2xl glass-surface">
            <table className="w-full text-left border-collapse text-[1.16rem]">
              <thead>
                <tr className="border-b border-white/[0.14] text-white/60">
                  <th className="px-6 py-4">Region</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Median RTT</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.1]">
                {EDGE_REGIONS.map((r) => (
                  <tr key={r.code}>
                    <td className="px-6 py-4 text-white">{r.city}</td>
                    <td className="px-6 py-4 code-strict text-[12px] text-white/65">{r.code}</td>
                    <td className="px-6 py-4 text-[#34d399]">{r.latencyMs}ms</td>
                    <td className="px-6 py-4 text-white/85">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GridSection>
        <GridSection theme="subtle">
          <SubpageVideoWall videos={STATUS_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="light">
          <GlassImageGallery items={STATUS_IMAGES} columns="grid-cols-2 sm:grid-cols-4" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
