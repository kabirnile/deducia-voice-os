import type { Metadata } from "next";
import { ShieldCheck, Lock, Fingerprint, Globe, AlertTriangle, FileCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { SUPPORT_PAGES_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Security, Trust & Acceptable Use",
  description:
    "Deducia Trust Center detailing encryption, zero-retention audio processing, voice consent verification, guardrails, and acceptable use policies.",
};

const SECURITY_CARDS = [
  {
    icon: Lock,
    title: "TLS 1.3 & AES-256 Encryption",
    desc: "Every REST, WebSocket, and WebRTC signaling frame uses TLS 1.3 in transit, with SRTP media encryption on SIP trunks and AES-256 at rest.",
  },
  {
    icon: ShieldCheck,
    title: "Pre-Synthesis Guardrail Engine",
    desc: "Deterministic policy filters inspect tool calls, refund ceilings, and outgoing responses before synthesized audio leaves the edge node.",
  },
  {
    icon: Fingerprint,
    title: "Voice Consent Verification",
    desc: "Custom voice cloning mandates rotating challenge-phrase owner verification plus cryptographic consent attestation before activation.",
  },
  {
    icon: Globe,
    title: "Regional Edge Residency",
    desc: "Pin workloads to India (Mumbai), EU (Frankfurt), or US (Virginia) edge pools to satisfy local sovereignty and sector mandates.",
  },
  {
    icon: FileCheck,
    title: "Zero-Retention Audio Mode",
    desc: "Pass x-deducia-zero-retention: true on API sessions to process audio strictly in transient RAM with zero persistent storage.",
  },
  {
    icon: AlertTriangle,
    title: "Responsible Disclosure",
    desc: "Security researchers may report potential vulnerabilities directly to kabirnile@gmail.com for rapid triage and coordinated remediation.",
  },
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <div className="max-w-[760px]">
            <span className="eyebrow-mono">Trust Center &amp; Security</span>
            <h1 className="display-mega text-[#0c0a09] mt-4">
              Security, consent, and verifiable safety at the edge.
            </h1>
            <p className="body-lead text-[#4e4e4e] mt-5">
              Deducia embeds cryptographic verification, deterministic tool
              guardrails, and regional privacy controls straight into the Voice
              OS runtime.
            </p>
          </div>
        </GridSection>

        <GridSection theme="subtle" noPadding>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#e5e5e5] gap-px">
            {SECURITY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="bg-white p-8 space-y-3">
                  <span className="w-10 h-10 rounded-xl bg-[#f5f3f1] flex items-center justify-center">
                    <Icon className="w-4.5 h-4.5 text-[#0c0a09]" strokeWidth={1.5} />
                  </span>
                  <h2 className="title-card text-[#0c0a09] pt-2">{card.title}</h2>
                  <p className="text-[14.5px] text-[#4e4e4e] leading-[1.65]">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </GridSection>

        <GridSection theme="light" id="aup" className="scroll-mt-16">
          <div className="max-w-[780px] space-y-5">
            <span className="eyebrow-mono">Acceptable Use Policy</span>
            <h2 className="display-sub text-[#0c0a09]">
              Zero tolerance for non-consensual audio or deception.
            </h2>
            <p className="body-base text-[#4e4e4e]">
              All accounts, sandbox workspaces, and enterprise API keys operating
              on Deducia agree to abide strictly by the following rules:
            </p>
            <ul className="space-y-3 text-[14.5px] text-[#292524] list-disc pl-5 leading-relaxed">
              <li>
                Never clone, imitate, or synthesize a real person&apos;s voice
                without verifiable, explicit consent from the voice owner.
              </li>
              <li>
                Disclose synthetic AI voice identity clearly where required by
                law, including India IT Rules (2026) and regional transparency
                statutes.
              </li>
              <li>
                Do not operate fraudulent impersonation calls, phishing campaigns,
                harassment bots, or unlawful automated robocalling.
              </li>
              <li>
                Do not tamper with or strip synthetic content provenance headers
                generated by the Deducia runtime.
              </li>
            </ul>
            <div className="pt-4">
              <ButtonLink href="/contact" variant="primary-black" size="md">
                Report Abuse or Request Security Pack
              </ButtonLink>
            </div>
          </div>
        </GridSection>
        <GridSection theme="subtle">
          <GlassImageGallery
            items={SUPPORT_PAGES_IMAGES.slice(6, 12)}
            columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
