import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions of Service governing access to Deducia Voice OS, Deducia Agents, and Deducia Core API.",
};

const CLAUSES = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms & Eligibility",
    body: "By accessing or using deducia.com, Deducia Voice OS, Deducia Agents, Deducia Core API, or related software provided by Deducia, Inc. ('Deducia'), you agree to be bound by these Terms & Conditions. You represent that you are at least 18 years old and possess authority to bind your organization if registering on behalf of a legal entity.",
  },
  {
    id: "scope",
    title: "2. Scope of Voice OS, Agents & API Services",
    body: "Deducia provides programmable speech synthesis, real-time transcription, autonomous voice agent orchestration, WebRTC/SIP routing tools, developer SDKs, and browser studio interfaces. Specific features, regional edge availability, and quotas vary by plan tier.",
  },
  {
    id: "accounts",
    title: "3. Account Registration, Security & API Keys",
    body: "You are responsible for maintaining accurate account details, safeguarding workspace credentials, and strictly protecting all API keys (prefixed ddc_live_). All requests authenticated with your keys are treated as authorized actions by your workspace.",
  },
  {
    id: "aup",
    title: "4. Acceptable Use, Prohibited Conduct & Voice Consent Mandate",
    body: "You agree NOT to use Deducia for unlawful, deceptive, abusive, or harmful conduct. In particular, non-consensual voice cloning, impersonation of private or public individuals without explicit verifiable consent, financial fraud, harassment, phishing, emergency-service disruption, or unlawful automated robocalling/spam are strictly prohibited and grounds for immediate suspension.",
  },
  {
    id: "disclosure",
    title: "5. AI-Generated Content Disclosure & Provenance Compliance",
    body: "Where required by applicable law — including India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules (2026), EU AI Act transparency obligations, and US state/federal disclosure mandates — you must clearly disclose synthetic audio or AI agent identity to end listeners and must not strip or tamper with Deducia provenance headers or embedded watermarks.",
  },
  {
    id: "ip",
    title: "6. Intellectual Property Rights & Output Ownership",
    body: "As between you and Deducia, you retain all rights to lawful input scripts, authorized voice recordings, and generated outputs created through your workspace, subject to these Terms. Deducia retains all rights, title, and interest in the platform software, acoustic models, APIs, design systems, trademarks, and Deducia winged logo mark.",
  },
  {
    id: "billing",
    title: "7. Pay-As-You-Go Billing, Credits, Taxes & Refunds",
    body: "Metered API usage is billed transparently per synthesized character, processed ASR minute, and active voice agent minute as published on /pricing. Optional monthly plans renew unless cancelled prior to the next billing cycle. Fees exclude applicable GST, VAT, or sales taxes. Except where required by law, consumed usage credits are non-refundable.",
  },
  {
    id: "third-party",
    title: "8. Third-Party Integrations, BYO-LLM & Telephony Carriers",
    body: "When you connect external large language models, vector databases, webhooks, or SIP telephony carriers, those third-party providers operate under their own agreements and uptime profiles. Deducia is not responsible for external provider outages or policy violations.",
  },
  {
    id: "availability",
    title: "9. Service Availability, Beta Features & Rate Limiting",
    body: "Deducia targets high availability across global edge regions as tracked at /status. Sandbox, experimental, and preview features are offered as-is and may change. Rate limits apply per tier to preserve multi-tenant stability.",
  },
  {
    id: "confidentiality",
    title: "10. Confidentiality & Data Protection Reference",
    body: "Each party will safeguard non-public technical and business information received under this agreement using reasonable care. Personal data processing and zero-retention controls are governed by the Deducia Privacy Policy (/privacy).",
  },
  {
    id: "warranty",
    title: "11. Disclaimers of Warranties & Limitation of Liability",
    body: "EXCEPT AS EXPRESSLY SET FORTH IN A SIGNED ENTERPRISE SLA, DEDUCIA SERVICES ARE PROVIDED 'AS IS' WITHOUT WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR UNINTERRUPTED OPERATION. TO THE MAXIMUM EXTENT PERMITTED BY LAW, DEDUCIA'S AGGREGATE LIABILITY WILL NOT EXCEED FEES PAID BY YOU IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.",
  },
  {
    id: "indemnification",
    title: "12. Indemnification",
    body: "You agree to indemnify and hold harmless Deducia, Inc. from third-party claims arising from your unlawful inputs, failure to secure voice-owner consent, breach of AI-disclosure obligations, or unauthorized use of generated audio.",
  },
  {
    id: "termination",
    title: "13. Termination, Suspension & Data Export",
    body: "You may close your workspace at any time. Deducia may suspend access immediately for material breach, security risk, or violation of the Voice Consent Mandate. Upon closure, you may export account configuration artifacts prior to scheduled deletion.",
  },
  {
    id: "governing-law",
    title: "14. Governing Law, Dispute Resolution & Amendments",
    body: "These Terms are governed by applicable laws in India (and supplemented by mandatory consumer or enterprise protections where applicable). We will provide notice of material updates by revising the effective date below.",
  },
  {
    id: "contact",
    title: "15. Contact Information",
    body: "Legal notices, compliance requests, and questions regarding these Terms may be directed to Deducia, Inc. at kabirnile@gmail.com (legal@deducia.com alias).",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="max-w-[1280px] mx-auto border-x border-[#e5e5e5] grid grid-cols-1 lg:grid-cols-12">
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#e5e5e5] bg-[#faf9f8] p-6 sm:p-8">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div>
                <span className="eyebrow-mono">Legal Documentation</span>
                <h1 className="display-sub text-[#0c0a09] mt-2">
                  Terms &amp; Conditions
                </h1>
                <p className="font-mono text-[11.5px] text-[#777169] mt-2">
                  Effective: December 22, 2026
                  <br />
                  Entity: Deducia, Inc. (deducia.com)
                </p>
              </div>
              <nav className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-2">
                {CLAUSES.map((c) => (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    className="block text-[12.5px] text-[#4e4e4e] hover:text-[#0c0a09] py-1 transition-colors"
                  >
                    {c.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-8 p-6 sm:p-10 lg:p-14 max-w-[780px] space-y-10">
            <p className="body-lead text-[#4e4e4e]">
              These Terms &amp; Conditions govern your access to and use of the
              Deducia AI Voice OS platform, autonomous agent runtime, developer
              APIs, and related services.
            </p>
            <div className="space-y-9 divide-y divide-[#e5e5e5]">
              {CLAUSES.map((c) => (
                <section
                  key={c.id}
                  id={c.id}
                  className="pt-8 first:pt-0 scroll-mt-24 space-y-2.5"
                >
                  <h2 className="text-[18px] font-medium text-[#0c0a09] tracking-[-0.015em]">
                    {c.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.72] text-[#4e4e4e]">
                    {c.body}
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
