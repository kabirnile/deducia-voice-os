import type { Metadata } from "next";
import { ShieldCheck, Lock, Fingerprint, Globe, AlertTriangle, FileCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { SECURITY_VIDEOS, SECURITY_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Security, Trust & Acceptable Use",
  description: "Encryption, guardrails, consent verification, and zero-retention controls across Deducia Infrastructure.",
};

const CARDS = [
  { icon: Lock, title: "TLS 1.3 & AES-256", desc: "Encrypted transport and storage across all Deducia cloud & desktop services." },
  { icon: ShieldCheck, title: "Deterministic Guardrails", desc: "Tool policies and safety gates inspect every automated agent action." },
  { icon: Fingerprint, title: "Consent & Provenance", desc: "Strict owner verification and disclosure aligned with India IT Rules (2026)." },
  { icon: Globe, title: "Regional Residency", desc: "Pin enterprise traffic to India (Mumbai), EU (Frankfurt), or US (Virginia)." },
  { icon: FileCheck, title: "Zero-Retention Option", desc: "Transient in-memory processing via header or workspace policy." },
  { icon: AlertTriangle, title: "Responsible Disclosure", desc: "Report vulnerabilities directly to kabirnile@gmail.com." },
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <span className="eyebrow-mono">Trust Center</span>
          <h1 className="display-mega mt-2 max-w-[820px]">Security &amp; Governance.</h1>
        </GridSection>
        <GridSection theme="subtle" noPadding>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white/[0.11] gap-px">
            {CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="bg-[#050507] p-8 space-y-3">
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.4} />
                  <h2 className="title-card text-white pt-1">{card.title}</h2>
                  <p className="body-base">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </GridSection>
        <GridSection theme="light" id="aup" className="scroll-mt-16">
          <div className="max-w-[780px] space-y-4">
            <span className="eyebrow-mono">Acceptable Use Policy</span>
            <h2 className="display-section">Strict Consent &amp; Integrity.</h2>
            <p className="body-base">
              Non-consensual voice synthesis, impersonation, fraud, spam, or
              tampering with AI disclosure/provenance markers is strictly
              prohibited across all Deducia products.
            </p>
          </div>
        </GridSection>
        <GridSection theme="subtle">
          <SubpageVideoWall videos={SECURITY_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="light">
          <GlassImageGallery items={SECURITY_IMAGES} columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
