"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, AudioLines, Bot, Terminal } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";

const PILLARS = [
  {
    index: "01",
    name: "Deducia Voice OS",
    tagline:
      "Studio-grade synthesis, vocal direction, and real-time audio pipelines.",
    href: "/voice-os",
    cta: "Explore Voice OS",
    icon: AudioLines,
    glow: "radial-gradient(circle at 88% 12%, rgba(244,197,168,0.48), rgba(247,197,204,0.22) 45%, transparent 72%)",
    accentDot: "bg-[#ea580c]",
    specs: [
      "30+ Language Readiness",
      "Expressive Prosody Tags",
      "Consent-Verified Voice Design",
      "Sub-75ms Flash Mode",
    ],
  },
  {
    index: "02",
    name: "Deducia Agents",
    tagline:
      "Autonomous voice and chat agents that reason, verify, and execute actions.",
    href: "/agents",
    cta: "Explore Agents",
    icon: Bot,
    glow: "radial-gradient(circle at 88% 12%, rgba(186,230,253,0.58), rgba(200,184,224,0.28) 45%, transparent 72%)",
    accentDot: "bg-[#1d4ed8]",
    specs: [
      "Visual Workflow Graphs",
      "SIP & WebRTC Telephony",
      "Deterministic Guardrails",
      "Live Call Observability",
    ],
  },
  {
    index: "03",
    name: "Deducia Core API",
    tagline:
      "Low-latency streaming primitives engineered for developers building AI-native software.",
    href: "/docs",
    cta: "Read API Docs",
    icon: Terminal,
    glow: "radial-gradient(circle at 88% 12%, rgba(214,211,209,0.45), rgba(167,229,211,0.18) 45%, transparent 72%)",
    accentDot: "bg-[#171717]",
    specs: [
      "Bi-Directional WebSockets",
      "Zero-Dependency Typed SDKs",
      "BYO-LLM & RAG Hooks",
      "99.95% Edge SLA Architecture",
    ],
  },
];

export function PlatformPillars() {
  return (
    <GridSection theme="light" noPadding>
      <div className="px-5 sm:px-8 lg:px-12 py-14 md:py-20 border-b border-[#e5e5e5]">
        <span className="eyebrow-mono">Platform Architecture</span>
        <h2 className="display-section text-[#0c0a09] mt-3 max-w-[700px]">
          Three tightly integrated layers built for production voice AI.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5]">
        {PILLARS.map((pillar, i) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative overflow-hidden p-7 sm:p-9 lg:p-10 flex flex-col justify-between min-h-[380px] bg-white hover:bg-[#faf9f8]/70 transition-colors"
            >
              {/* Atmospheric contextual corner wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: pillar.glow }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#777169] tracking-[0.08em]">
                    LAYER {pillar.index}
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#e5e5e5] flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <Icon className="w-4 h-4 text-[#0c0a09]" strokeWidth={1.5} />
                  </span>
                </div>

                <h3 className="display-sub text-[#0c0a09] mt-8">{pillar.name}</h3>
                <p className="body-base text-[#4e4e4e] mt-3">{pillar.tagline}</p>

                <ul className="mt-7 space-y-2.5">
                  {pillar.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 text-[13.5px] text-[#292524]"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${pillar.accentDot}`}
                      />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-10 pt-5 border-t border-[#e5e5e5]/80">
                <Link
                  href={pillar.href}
                  className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0c0a09]"
                >
                  {pillar.cta}
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GridSection>
  );
}
