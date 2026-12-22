import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { PRIVACY_VIDEOS, PRIVACY_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Deducia Privacy Policy covering DPDP Act, GDPR, CCPA rights, zero-retention controls, and data security.",
};

const SECTIONS = [
  ["1. Information We Collect", "Account details, workspace configuration, billing telemetry, essential cookies, and user-submitted prompts or payloads strictly as needed to operate Deducia services."],
  ["2. How We Use Information", "To deliver DED Studio, Deducia AI, Agent DED, SaaS infrastructure, safety enforcement, metering, and responsive support."],
  ["3. Temporary AI Chat Privacy", "Conversations inside the deducia.com AI Mode popup are processed transiently via server-side Gemini API calls and are not persisted in any deducia.com database."],
  ["4. Zero-Retention Controls", "Enterprise and Scale API workspaces support in-memory processing via x-deducia-zero-retention headers."],
  ["5. Your Rights (DPDP Act, GDPR & CCPA)", "You may request access, correction, export, deletion, or grievance redressal anytime by contacting our privacy desk."],
  ["6. Security Measures", "TLS 1.3 in transit, AES-256 at rest, scoped keys, and strict least-privilege access."],
  ["7. Data Processing Addendum (#dpa)", "Enterprise teams may request a countersigned DPA incorporating standard contractual clauses by emailing kabirnile@gmail.com."],
  ["8. Grievance & Contact", "Contact Deducia, Inc. Grievance Officer at kabirnile@gmail.com. Last updated December 22, 2026."],
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <span className="eyebrow-mono">Privacy · DPDP / GDPR / CCPA Ready</span>
          <h1 className="display-mega mt-2">Privacy Policy.</h1>
        </GridSection>
        <GridSection theme="subtle">
          <div id="dpa" className="max-w-[820px] space-y-6 rounded-[28px] glass-surface p-7 sm:p-11">
            {SECTIONS.map(([t, b]) => (
              <section key={t} className="space-y-2 pb-6 border-b border-white/[0.1] last:border-0 last:pb-0">
                <h2 className="title-card text-white">{t}</h2>
                <p className="body-base">{b}</p>
              </section>
            ))}
          </div>
        </GridSection>
        <GridSection theme="light">
          <SubpageVideoWall videos={PRIVACY_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="subtle">
          <GlassImageGallery items={PRIVACY_IMAGES} columns="grid-cols-2 sm:grid-cols-5" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
