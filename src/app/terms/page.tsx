import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { TERMS_VIDEOS, TERMS_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions governing Deducia Infrastructure, DED Studio, Deducia AI, Agent DED, and cloud services.",
};

const CLAUSES = [
  ["1. Acceptance & Eligibility", "By using deducia.com, DED Studio, Deducia AI, Agent DED, or any Deducia, Inc. software, API, or cloud service, you agree to these Terms and confirm you are at least 18 years old."],
  ["2. Scope of Deducia Infrastructure", "Deducia provides software tools, desktop apps, enterprise SaaS runtimes, autonomous AI agents, chatbots, APIs, and optional audio/voice modules."],
  ["3. Accounts & API Security", "You are responsible for safeguarding credentials and API keys issued through app.deducia.com or desktop software. All authenticated actions belong to your workspace."],
  ["4. Acceptable Use & Consent Mandate", "Unlawful activity, fraud, phishing, harassment, non-consensual voice/likeness synthesis, and malicious automation are strictly prohibited and result in immediate termination."],
  ["5. AI Content Disclosure & Provenance", "Where required by applicable law (including India IT Rules 2026 and global transparency mandates), you must disclose AI-generated outputs and preserve provenance headers."],
  ["6. Intellectual Property", "You retain rights to lawful inputs and outputs created via Deducia. Deducia, Inc. retains ownership of all software, trademarks, ultra-white winged logo, APIs, and infrastructure."],
  ["7. Billing & Refunds", "Paid plans and metered API usage are billed transparently as published on /pricing. Taxes (GST/VAT) apply where required. Consumed usage credits are non-refundable."],
  ["8. Third-Party Services", "External carriers, Microsoft Store distribution, LLMs, and linked ecosystem platforms operate under their respective terms."],
  ["9. Disclaimers & Liability Cap", "Services are provided 'as is' except under a signed enterprise SLA. Aggregate liability is capped at fees paid in the trailing 12 months."],
  ["10. Contact & Legal Notices", "Send legal notices or compliance inquiries to Deducia, Inc. at kabirnile@gmail.com. Effective December 22, 2026."],
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <span className="eyebrow-mono">Legal · Effective December 22, 2026</span>
          <h1 className="display-mega mt-2">Terms &amp; Conditions.</h1>
        </GridSection>
        <GridSection theme="subtle">
          <div className="max-w-[820px] space-y-6 rounded-[28px] glass-surface p-7 sm:p-11">
            {CLAUSES.map(([t, b]) => (
              <section key={t} className="space-y-2 pb-6 border-b border-white/[0.1] last:border-0 last:pb-0">
                <h2 className="title-card text-white">{t}</h2>
                <p className="body-base">{b}</p>
              </section>
            ))}
          </div>
        </GridSection>
        <GridSection theme="light">
          <SubpageVideoWall videos={TERMS_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="subtle">
          <GlassImageGallery items={TERMS_IMAGES} columns="grid-cols-2 sm:grid-cols-5" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
