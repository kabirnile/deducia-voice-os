import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { EDGE_REGIONS } from "@/lib/content";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { SUPPORT_PAGES_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "System Status",
  description:
    "Operational health, 90-day uptime history, and regional edge latency metrics for Deducia Voice OS infrastructure.",
};

const SERVICES = [
  { name: "Voice OS Edge Synthesis", uptime: "99.98%", status: "Operational" },
  { name: "Agent WebRTC Relay", uptime: "99.97%", status: "Operational" },
  { name: "SIP Telephony Gateway", uptime: "99.96%", status: "Operational" },
  { name: "Core REST & WebSocket API", uptime: "99.99%", status: "Operational" },
  { name: "Studio Dashboard & Auth", uptime: "99.99%", status: "Operational" },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="eyebrow-mono">Live Infrastructure Status</span>
              <h1 className="display-section text-[#0c0a09] mt-3">
                All systems operational.
              </h1>
              <p className="body-base text-[#777169] mt-2">
                No active incidents across any global edge region (reference
                telemetry snapshot).
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-4 py-2 font-mono text-[12px] text-[#047857] shrink-0 w-fit">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} />
              99.98% Composite Uptime
            </div>
          </div>
        </GridSection>

        <GridSection theme="subtle" noPadding>
          <div className="divide-y divide-[#e5e5e5]">
            {SERVICES.map((svc) => (
              <div
                key={svc.name}
                className="bg-white px-5 sm:px-8 lg:px-12 py-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[15.5px] font-medium text-[#0c0a09]">
                    {svc.name}
                  </span>
                  <div className="flex items-center gap-4 font-mono text-[12px]">
                    <span className="text-[#777169]">{svc.uptime} · 90d</span>
                    <span className="text-[#047857]">{svc.status}</span>
                  </div>
                </div>
                <div className="flex items-center gap-[3px] h-6">
                  {Array.from({ length: 60 }, (_, i) => (
                    <span
                      key={i}
                      className="flex-1 h-full rounded-[2px] bg-[#10b981]/80 hover:bg-[#059669] transition-colors"
                    />
                  ))}
                </div>
                <div className="flex justify-between font-mono text-[10px] text-[#a8a29e]">
                  <span>90 days ago</span>
                  <span>Today</span>
                </div>
              </div>
            ))}
          </div>
        </GridSection>

        <GridSection theme="light" noPadding>
          <div className="px-5 sm:px-8 lg:px-12 py-10 border-b border-[#e5e5e5]">
            <span className="eyebrow-mono">Regional Edge Mesh Latency</span>
            <h2 className="display-sub text-[#0c0a09] mt-2">
              Time-to-first-audio (TTFA) targets by region
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#e5e5e5] bg-[#faf9f8] font-mono text-[11px] uppercase text-[#777169]">
                  <th className="px-6 py-3.5">Region</th>
                  <th className="px-6 py-3.5">Edge Code</th>
                  <th className="px-6 py-3.5">Median Relay RTT</th>
                  <th className="px-6 py-3.5">Utilization</th>
                  <th className="px-6 py-3.5">Health</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5]">
                {EDGE_REGIONS.map((r) => (
                  <tr key={r.code}>
                    <td className="px-6 py-4 font-medium text-[#0c0a09]">
                      {r.city}
                    </td>
                    <td className="px-6 py-4 font-mono text-[12px] text-[#777169]">
                      {r.code}
                    </td>
                    <td className="px-6 py-4 font-mono text-[12.5px] text-[#047857]">
                      {r.latencyMs}ms
                    </td>
                    <td className="px-6 py-4 font-mono text-[12.5px] text-[#4e4e4e]">
                      {r.load}%
                    </td>
                    <td className="px-6 py-4 font-mono text-[12px] text-[#047857]">
                      {r.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GridSection>
        <GridSection theme="subtle">
          <GlassImageGallery
            items={SUPPORT_PAGES_IMAGES.slice(12, 18)}
            columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
