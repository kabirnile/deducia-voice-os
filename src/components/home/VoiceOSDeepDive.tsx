"use client";

import React, { useState } from "react";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { EDGE_REGIONS } from "@/lib/content";
import { cn } from "@/lib/utils";

const PROSODY_CURVES: Record<
  string,
  { label: string; path: string; note: string; energy: string }
> = {
  measured: {
    label: "[measured]",
    path: "M0,62 C40,60 70,52 110,55 C150,58 190,46 230,50 C270,54 310,49 360,52",
    note: "Balanced tempo · Subtle cadence dips",
    energy: "0.48",
  },
  whispers: {
    label: "[whispers]",
    path: "M0,74 C50,72 90,68 140,70 C190,72 240,67 290,70 C320,71 340,72 360,72",
    note: "Soft breathiness · Low harmonic ceiling",
    energy: "0.24",
  },
  urgent: {
    label: "[urgent]",
    path: "M0,58 C35,28 70,66 110,22 C150,52 190,18 240,48 C280,22 320,42 360,26",
    note: "Elevated pitch arcs · 1.14x cadence",
    energy: "0.89",
  },
  chuckles: {
    label: "[chuckles]",
    path: "M0,60 C30,36 55,64 85,38 C115,62 145,42 180,58 C220,48 270,38 320,54 C340,58 350,52 360,50",
    note: "Warm micro-oscillation · Natural laughter contour",
    energy: "0.68",
  },
};

const PHONEME_LANGS = [
  { code: "EN", label: "English", sample: "/ˈdɛd.juː.ʃə vɔɪs oʊ ɛs/" },
  { code: "HI", label: "Hindi", sample: "/डेड्यूसिया वॉइस ओएस/" },
  { code: "FR", label: "French", sample: "/dɛ.dy.sja vɔjs o.ɛs/" },
  { code: "ES", label: "Spanish", sample: "/deˈðu.sja βois o.es/" },
  { code: "AR", label: "Arabic", sample: "/ديديوسيا فويس أو إس/" },
  { code: "JA", label: "Japanese", sample: "/デデューシア ボイスOS/" },
];

export function VoiceOSDeepDive() {
  const [activeTone, setActiveTone] = useState<string>("measured");
  const [stability, setStability] = useState(72);
  const [clarity, setClarity] = useState(84);
  const [expressiveness, setExpressiveness] = useState(64);
  const [speed, setSpeed] = useState(1.0);
  const [activeLang, setActiveLang] = useState("EN");
  const [denoised, setDenoised] = useState(true);

  const curve = PROSODY_CURVES[activeTone] || PROSODY_CURVES.measured;
  const phoneme =
    PHONEME_LANGS.find((l) => l.code === activeLang) || PHONEME_LANGS[0];

  return (
    <GridSection theme="subtle">
      {/* Split Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 md:mb-16">
        <div className="lg:col-span-7">
          <span className="eyebrow-mono">01 / Deducia Voice OS</span>
          <h2 className="display-section text-[#0c0a09] mt-3">
            Human-grade speech engineered like an operating system.
          </h2>
        </div>
        <div className="lg:col-span-5 space-y-5">
          <p className="body-base text-[#4e4e4e]">
            Fine-tune breathing micro-pauses, emotional inflection, pacing, and
            acoustic cleanliness right at the kernel layer — before audio frames
            ever enter your WebRTC or SIP pipeline.
          </p>
          <ButtonLink href="/dashboard" variant="primary-black" size="md">
            Launch Speech Studio
          </ButtonLink>
        </div>
      </div>

      {/* 5-Card Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Wide Span 2 — Inline Expressive Direction Engine */}
        <div className="lg:col-span-2 rounded-2xl surface-editorial-card p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow-mono">Inline Prosody Control</span>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(PROSODY_CURVES).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTone(key)}
                    className={cn(
                      "px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
                      activeTone === key
                        ? "bg-[#0c0a09] text-white"
                        : "bg-[#f5f3f1] text-[#4e4e4e] hover:bg-[#ece8e4]"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <h3 className="title-card text-[#0c0a09] mt-4">
              Inline Expressive Direction Engine
            </h3>
            <p className="text-[14px] text-[#777169] mt-1.5 leading-[1.55] max-w-[540px]">
              Bracketed direction cues dynamically reshape pitch contour, vowel
              energy, and pause timing mid-sentence — with zero extra model hops.
            </p>
          </div>

          <div className="rounded-xl border border-[#e5e5e5] bg-[#faf9f8] p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#777169] mb-2">
              <span>PITCH CONTOUR · F0 (HZ)</span>
              <span>ENERGY {curve.energy}</span>
            </div>
            <svg
              viewBox="0 0 360 90"
              className="w-full h-24 overflow-visible"
              aria-hidden="true"
            >
              <line x1="0" y1="25" x2="360" y2="25" stroke="#e5e5e5" strokeDasharray="3 4" />
              <line x1="0" y1="50" x2="360" y2="50" stroke="#e5e5e5" strokeDasharray="3 4" />
              <line x1="0" y1="75" x2="360" y2="75" stroke="#e5e5e5" strokeDasharray="3 4" />
              <path
                d={curve.path}
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <div className="mt-2 pt-2.5 border-t border-[#e5e5e5] flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="font-mono text-[#5b21b6]">{curve.label}</span>
              <span className="text-[#4e4e4e]">{curve.note}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Interactive Timbre Calibration */}
        <div className="rounded-2xl surface-editorial-card p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <span className="eyebrow-mono">Acoustic Parameters</span>
            <h3 className="title-card text-[#0c0a09] mt-3">
              Zero-Shot &amp; Studio Voice Architecture
            </h3>
            <p className="text-[14px] text-[#777169] mt-1.5 leading-[1.55]">
              Drag parameters in real time to inspect synthesis determinism.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                label: "Stability",
                value: stability,
                display: `${stability}%`,
                min: 20,
                max: 100,
                step: 1,
                onChange: (v: number) => setStability(v),
              },
              {
                label: "Clarity & Presence",
                value: clarity,
                display: `${clarity}%`,
                min: 30,
                max: 100,
                step: 1,
                onChange: (v: number) => setClarity(v),
              },
              {
                label: "Expressiveness",
                value: expressiveness,
                display: `${expressiveness}%`,
                min: 10,
                max: 100,
                step: 1,
                onChange: (v: number) => setExpressiveness(v),
              },
              {
                label: "Pacing",
                value: speed,
                display: `${speed.toFixed(2)}x`,
                min: 0.7,
                max: 1.3,
                step: 0.05,
                onChange: (v: number) => setSpeed(v),
              },
            ].map((ctrl) => (
              <div key={ctrl.label}>
                <div className="flex justify-between text-[12.5px] mb-1.5">
                  <span className="text-[#292524]">{ctrl.label}</span>
                  <span className="font-mono text-[#777169] tabular-nums">
                    {ctrl.display}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label={ctrl.label}
                  className="deducia-slider w-full"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={ctrl.value}
                  onChange={(e) => ctrl.onChange(Number(e.target.value))}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Multilingual Phoneme Alignment */}
        <div className="rounded-2xl surface-editorial-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <span className="eyebrow-mono">Global Continuity</span>
            <h3 className="title-card text-[#0c0a09] mt-3">
              Multilingual Phoneme Alignment
            </h3>
            <p className="text-[14px] text-[#777169] mt-1.5 leading-[1.55]">
              Maintain consistent speaker identity and prosody across 30+
              languages.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {PHONEME_LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setActiveLang(l.code)}
                  className={cn(
                    "px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
                    activeLang === l.code
                      ? "bg-[#0c0a09] text-white"
                      : "bg-[#f5f3f1] text-[#4e4e4e]"
                  )}
                >
                  {l.code}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-[#faf9f8] border border-[#e5e5e5] p-3.5">
              <span className="block font-mono text-[10.5px] text-[#777169]">
                {phoneme.label}
              </span>
              <span className="block font-mono text-[13.5px] text-[#0c0a09] mt-1">
                {phoneme.sample}
              </span>
            </div>
          </div>
        </div>

        {/* Card 4: Real-Time Audio Isolation */}
        <div className="rounded-2xl surface-editorial-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow-mono">Noise Suppression</span>
              <button
                type="button"
                onClick={() => setDenoised((d) => !d)}
                className={cn(
                  "px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer",
                  denoised
                    ? "bg-[#ecfdf5] text-[#047857] border border-[#a7f3d0]"
                    : "bg-[#fef2f2] text-[#b91c1c] border border-[#fecaca]"
                )}
              >
                {denoised ? "Clean Feed" : "Raw Mic"}
              </button>
            </div>
            <h3 className="title-card text-[#0c0a09] mt-3">
              Real-Time Audio Isolation
            </h3>
            <p className="text-[14px] text-[#777169] mt-1.5 leading-[1.55]">
              Isolate vocal fundamentals from traffic, cafe hum, and packet static.
            </p>
          </div>
          <div className="rounded-xl bg-[#faf9f8] border border-[#e5e5e5] p-4 flex items-end gap-1 h-20">
            {Array.from({ length: 28 }, (_, i) => {
              const speech = i >= 6 && i <= 21;
              const h = denoised
                ? speech
                  ? 22 + Math.abs(Math.sin(i * 0.9)) * 42
                  : 4
                : 18 + Math.abs(Math.cos(i * 1.4)) * 40;
              return (
                <span
                  key={i}
                  className={cn(
                    "flex-1 rounded-full transition-all duration-300",
                    denoised
                      ? speech
                        ? "bg-[#0c0a09]"
                        : "bg-[#d6d3d1]"
                      : "bg-[#dc2626]/55"
                  )}
                  style={{ height: `${Math.round(h)}%` }}
                />
              );
            })}
          </div>
        </div>

        {/* Card 5: Global Edge Latency Readout */}
        <div className="rounded-2xl surface-editorial-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <span className="eyebrow-mono">Edge Mesh Telemetry</span>
            <h3 className="title-card text-[#0c0a09] mt-3">
              Streaming Edge Delivery
            </h3>
            <p className="text-[14px] text-[#777169] mt-1.5 leading-[1.55]">
              Co-located regional media relays keep voice jitter imperceptible.
            </p>
          </div>
          <div className="divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5] font-mono text-[12px]">
            {EDGE_REGIONS.map((r) => (
              <div
                key={r.code}
                className="flex items-center justify-between py-2"
              >
                <span className="text-[#292524]">{r.city}</span>
                <span className="text-[#047857] tabular-nums">
                  {r.latencyMs}ms
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GridSection>
  );
}
