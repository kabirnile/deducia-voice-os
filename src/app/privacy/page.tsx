import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Deducia Privacy Policy covering data collection, voice biometric consent, zero-retention controls, DPDP Act, GDPR, and CCPA rights.",
};

const PRIVACY_SECTIONS = [
  {
    id: "collect",
    title: "1. Information We Collect",
    body: "We collect account credentials (name, email address), workspace configuration metadata, billing usage counters, essential functional cookies, and — strictly when submitted by you — text scripts, audio streams, and webhook payloads processed by Deducia Voice OS or Agents.",
  },
  {
    id: "use",
    title: "2. How We Use Information",
    body: "We process information solely to deliver low-latency audio synthesis and agent orchestration, enforce abuse/safety guardrails, calculate pay-as-you-go usage metering, respond to support inquiries, and maintain regional service reliability.",
  },
  {
    id: "voice-biometrics",
    title: "3. Voice Biometric Data, Consent & Zero-Retention Controls",
    body: "Voice recordings uploaded for custom profile enrollment require explicit owner verification. Scale and Enterprise customers may enable Zero-Retention API mode (via dashboard toggle or the x-deducia-zero-retention header), ensuring audio and transcript payloads are processed exclusively in transient memory.",
  },
  {
    id: "subprocessors",
    title: "4. Subprocessors, Infrastructure & Cross-Border Transfers",
    body: "Deducia relies on vetted cloud compute, regional edge relay, and payment infrastructure providers operating under written data-protection agreements. Customers may pin traffic to India (ap-south-1), EU (eu-central-1), or US (us-east-1) edge pools.",
  },
  {
    id: "retention",
    title: "5. Data Retention & Deletion Controls",
    body: "Account metadata persists while your workspace remains active. Temporary API buffers are purged immediately upon stream completion in zero-retention mode. Workspace deletion requests trigger systematic removal within 30 days, subject to statutory tax recordkeeping.",
  },
  {
    id: "rights",
    title: "6. Your Privacy Rights (DPDP Act, GDPR & CCPA/CPRA)",
    body: "Depending on your jurisdiction, you hold rights to access, correct, port, restrict, or erase personal data, withdraw consent for voice profile processing, and lodge grievances under India's Digital Personal Data Protection Act (DPDP Act), EU GDPR, and California CCPA/CPRA frameworks.",
  },
  {
    id: "security",
    title: "7. Security Measures",
    body: "All traffic is encrypted in transit using TLS 1.3 (and SRTP for telephony media where supported), and persisted configuration data is encrypted at rest using AES-256 with least-privilege role-based access controls.",
  },
  {
    id: "children",
    title: "8. Children's Privacy",
    body: "Deducia services are not directed to individuals under 18. We do not knowingly collect personal data or voice biometrics from minors.",
  },
  {
    id: "dpa",
    title: "9. Data Processing Addendum (DPA)",
    body: "Enterprise customers acting as Data Controllers / Data Fiduciaries may request a countersigned Data Processing Addendum incorporating standard contractual clauses and regional residency commitments by emailing kabirnile@gmail.com.",
  },
  {
    id: "contact",
    title: "10. Grievance & Privacy Officer Contact",
    body: "To exercise privacy rights, request deletion, or contact Deducia's Grievance Officer, email kabirnile@gmail.com with the subject line 'Deducia Privacy Request'.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="max-w-[1280px] mx-auto border-x border-[#e5e5e5] grid grid-cols-1 lg:grid-cols-12">
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#e5e5e5] bg-[#faf9f8] p-6 sm:p-8">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div>
                <span className="eyebrow-mono">Privacy &amp; Data Protection</span>
                <h1 className="display-sub text-[#0c0a09] mt-2">
                  Privacy Policy
                </h1>
                <p className="font-mono text-[11.5px] text-[#777169] mt-2">
                  Last Updated: December 22, 2026
                  <br />
                  DPDP Act · GDPR · CCPA Ready
                </p>
              </div>
              <nav className="space-y-1.5">
                {PRIVACY_SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-[12.5px] text-[#4e4e4e] hover:text-[#0c0a09] py-1 transition-colors"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-8 p-6 sm:p-10 lg:p-14 max-w-[780px] space-y-10">
            <p className="body-lead text-[#4e4e4e]">
              Deducia, Inc. respects the privacy of every developer, enterprise
              operator, and end listener interacting with our Voice OS
              infrastructure.
            </p>
            <div className="space-y-9 divide-y divide-[#e5e5e5]">
              {PRIVACY_SECTIONS.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="pt-8 first:pt-0 scroll-mt-24 space-y-2.5"
                >
                  <h2 className="text-[18px] font-medium text-[#0c0a09] tracking-[-0.015em]">
                    {s.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.72] text-[#4e4e4e]">
                    {s.body}
                  </p>
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
