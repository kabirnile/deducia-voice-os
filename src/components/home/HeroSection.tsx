"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <GridSection
      theme="light"
      noBottomBorder
      showCrosshairs={false}
      innerClassName="relative overflow-hidden px-5 sm:px-8 lg:px-12 pt-14 md:pt-20 pb-10 md:pb-14"
    >
      {/* Subtle Atmospheric Pastel Radial Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[520px] opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 28% 36%, rgba(186,230,253,0.42), transparent 72%), radial-gradient(ellipse 42% 48% at 72% 30%, rgba(200,184,224,0.34), transparent 70%), radial-gradient(ellipse 38% 42% at 50% 62%, rgba(244,197,168,0.22), transparent 75%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-[900px] mx-auto">
        {/* Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/research"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#f5f3f1] border border-black/[0.06] px-3.5 py-1.5 text-[12.5px] text-[#292524] hover:bg-[#ece8e4] transition-colors shadow-[rgba(0,0,0,0.03)_0px_1px_2px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse-soft shrink-0" />
            <span>
              Introducing Deducia Voice OS 2.0 — Sub-75ms Agentic Voice
              Infrastructure
            </span>
            <ArrowRight
              className="w-3.5 h-3.5 text-[#777169] transition-transform group-hover:translate-x-0.5 shrink-0"
              strokeWidth={1.6}
            />
          </Link>
        </motion.div>

        {/* Primary Display Mega Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="display-mega text-[#0c0a09] mt-8 md:mt-10"
        >
          The AI Voice OS for
          <br />
          Autonomous Agents
        </motion.h1>

        {/* Editorial Lead Copy */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="body-lead text-[#4e4e4e] max-w-[660px] mt-6"
        >
          Build, orchestrate, and deploy human-grade voice agents and real-time
          audio pipelines from one unified agentic operating system — engineered
          for ultra-low latency, expressive speech, and deterministic tool
          execution.
        </motion.p>

        {/* Action Pill Pair */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 mt-9"
        >
          <ButtonLink href="/dashboard" variant="primary-black" size="lg">
            Open Voice OS Dashboard
          </ButtonLink>
          <ButtonLink href="/docs" variant="secondary-white" size="lg">
            Explore API Docs
          </ButtonLink>
        </motion.div>

        {/* Micro Trust Spec Strip */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-9 font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.09em] text-[#777169] leading-relaxed"
        >
          SUB-75MS STREAMING
          <span className="mx-2.5 text-[#cfcfcf]">·</span>
          WEBRTC &amp; SIP NATIVE
          <span className="mx-2.5 text-[#cfcfcf]">·</span>
          30+ LANGUAGES
          <span className="mx-2.5 text-[#cfcfcf]">·</span>
          PAY-AS-YOU-GO INFRASTRUCTURE
        </motion.p>
      </div>
    </GridSection>
  );
}
