import React from "react";
import Link from "next/link";
import { ShieldCheck, Fingerprint, Lock, ArrowRight } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Deterministic Guardrails",
    body: "Policy enforcement layers inspect every agent response and tool call before audio leaves the edge — preventing prompt injection, unauthorized commitments, and off-policy claims.",
  },
  {
    icon: Fingerprint,
    title: "Cryptographic Provenance & Consent",
    body: "Mandatory voice-owner verification for custom voice profiles, embedded synthetic audio provenance markers, and clear AI-disclosure workflows aligned with India IT Rules (2026) and global standards.",
  },
  {
    icon: Lock,
    title: "Enterprise Isolation & Auditability",
    body: "End-to-end TLS 1.3 and AES-256 encryption, zero-retention API mode, RBAC workspace controls, full immutable transcript audit logs, and configurable regional routing (India / EU / US).",
  },
];

export function SafetyGovernance() {
  return (
    <GridSection theme="light" noPadding>
      <div className="px-5 sm:px-8 lg:px-12 py-14 md:py-20 border-b border-[#e5e5e5]">
        <span className="eyebrow-mono">06 / Trust &amp; Governance</span>
        <h2 className="display-section text-[#0c0a09] mt-3 max-w-[680px]">
          Safety, consent, and provenance built into the kernel.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5]">
        {TRUST_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="p-7 sm:p-9 lg:p-10 space-y-4">
              <span className="w-10 h-10 rounded-xl bg-[#f5f3f1] border border-black/[0.05] flex items-center justify-center">
                <Icon className="w-4.5 h-4.5 text-[#0c0a09]" strokeWidth={1.5} />
              </span>
              <h3 className="title-card text-[#0c0a09] pt-2">{item.title}</h3>
              <p className="text-[14.5px] text-[#4e4e4e] leading-[1.64]">
                {item.body}
              </p>
            </div>
          );
        })}
      </div>

      <div className="px-5 sm:px-8 lg:px-12 py-5 border-t border-[#e5e5e5] flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777169]">
          TLS 1.3 · AES-256 · ZERO-RETENTION READY · DPDP / GDPR ALIGNED
        </span>
        <Link
          href="/security"
          className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0c0a09] hover:underline shrink-0"
        >
          Read Trust Architecture
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        </Link>
      </div>
    </GridSection>
  );
}
