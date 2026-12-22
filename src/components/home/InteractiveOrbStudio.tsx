"use client";

import React, { useState, useEffect } from "react";
import {
  Play,
  Square,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { audioEngine } from "@/lib/audioEngine";
import { cn } from "@/lib/utils";

type PlatformTab = "creative" | "agents" | "api";

interface OrbPersona {
  id: string;
  label: string;
  caption: string;
  voiceId: string;
  sample: string;
  gradient: string;
  glow: string;
}

const PLATFORM_TABS: Array<{ id: PlatformTab; label: string; dot: string }> = [
  { id: "creative", label: "Deducia Creative", dot: "bg-[#f97316]" },
  { id: "agents", label: "Deducia Agents", dot: "bg-[#0d9488]" },
  { id: "api", label: "Deducia API", dot: "bg-[#171717]" },
];

const ORBS: OrbPersona[] = [
  {
    id: "characters",
    label: "Characters",
    caption: "Expressive cinema voices with rich warmth & micro-breath.",
    voiceId: "elena",
    sample:
      "[confidently] Every frame carries presence when voice responds with true emotional grain.",
    gradient:
      "radial-gradient(circle at 30% 25%, #fed7aa 0%, #fb923c 38%, #c2410c 76%, #431407 100%)",
    glow: "rgba(249, 115, 22, 0.34)",
  },
  {
    id: "narration",
    label: "Narration",
    caption: "Measured documentary cadence built for editorial stories.",
    voiceId: "vikram",
    sample:
      "[measured] Quiet precision separates fleeting demos from lasting autonomous systems.",
    gradient:
      "radial-gradient(circle at 32% 28%, #ddd6fe 0%, #a78bfa 40%, #6d28d9 78%, #2e1065 100%)",
    glow: "rgba(139, 92, 246, 0.34)",
  },
  {
    id: "conversational",
    label: "Conversational",
    caption: "Warm, balanced timbre tuned for natural sub-75ms turns.",
    voiceId: "aria",
    sample:
      "[calmly] Welcome to Deducia. Ask anything, interrupt anytime — I respond instantly.",
    gradient:
      "radial-gradient(circle at 30% 24%, #ffffff 0%, #bae6fd 30%, #f4c5a8 65%, #c8b8e0 100%)",
    glow: "rgba(147, 197, 253, 0.42)",
  },
  {
    id: "director",
    label: "Cinema Director",
    caption: "Dramatic dynamic range for trailers, launches & reels.",
    voiceId: "sora",
    sample:
      "[energetically] Lights settle. Glass sharpens. Deducia Voice OS takes the stage.",
    gradient:
      "radial-gradient(circle at 28% 26%, #fecdd3 0%, #fb7185 42%, #be123c 78%, #4c0519 100%)",
    glow: "rgba(244, 63, 94, 0.32)",
  },
  {
    id: "realtime",
    label: "Realtime Agent",
    caption: "Crisp 68ms telephony presence with semantic barge-in.",
    voiceId: "kael",
    sample:
      "[confidently] Account verified, refund queued, SMS confirmation dispatched in twenty-eight milliseconds.",
    gradient:
      "radial-gradient(circle at 32% 25%, #a7f3d0 0%, #34d399 38%, #0f766e 76%, #042f2e 100%)",
    glow: "rgba(20, 184, 166, 0.34)",
  },
];

const BOTTOM_MODES = [
  "AI Voice Generator",
  "Text to Speech",
  "Music",
  "Speech to Text",
  "Voice Cloning",
  "Dubbing",
];

export function InteractiveOrbStudio() {
  const [platformTab, setPlatformTab] = useState<PlatformTab>("creative");
  const [centerIdx, setCenterIdx] = useState(2);
  const [bottomMode, setBottomMode] = useState(BOTTOM_MODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => audioEngine.stop();
  }, []);

  const total = ORBS.length;
  const activeOrb = ORBS[centerIdx];

  const move = (dir: -1 | 1) => {
    audioEngine.stop();
    setIsPlaying(false);
    setCenterIdx((i) => (i + dir + total) % total);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
      return;
    }
    audioEngine.speak(
      activeOrb.sample,
      activeOrb.voiceId,
      { speed: 1.0, expressiveness: 0.7 },
      {
        onStart: () => setIsPlaying(true),
        onEnd: () => setIsPlaying(false),
      }
    );
  };

  // Ordered offsets: -2, -1, 0, +1, +2
  const slots = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    orb: ORBS[(centerIdx + offset + total) % total],
    idx: (centerIdx + offset + total) % total,
  }));

  return (
    <GridSection theme="light" className="relative overflow-hidden">
      {/* Subtle Ambient Aura Behind Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[460px] opacity-45 blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${activeOrb.glow}, transparent 60%)`,
        }}
      />

      <div className="relative z-10 max-w-[1060px] mx-auto">
        {/* Top 3 Segmented Platform Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-[#f5f3f1] p-1.5 border border-black/[0.06] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]">
            {PLATFORM_TABS.map((tab) => {
              const active = platformTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPlatformTab(tab.id);
                    if (tab.id === "agents") setCenterIdx(4);
                    if (tab.id === "creative") setCenterIdx(2);
                    if (tab.id === "api") setCenterIdx(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 h-9 rounded-full text-[13.5px] transition-all cursor-pointer",
                    active
                      ? "bg-white text-[#0c0a09] font-medium shadow-[rgba(0,0,0,0.18)_0px_0px_1px,rgba(0,0,0,0.06)_0px_2px_6px]"
                      : "text-[#4e4e4e] hover:text-[#0c0a09]"
                  )}
                >
                  <span className={cn("w-2 h-2 rounded-full", tab.dot)} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Centerpiece Frosted Glass Orb Stage */}
        <div className="rounded-[28px] glass-light px-4 sm:px-8 pt-10 pb-8 text-center">
          <div className="relative flex items-center justify-center min-h-[250px] sm:min-h-[290px]">
            {/* Left Chevron */}
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous voice orb"
              className="absolute left-0 sm:left-2 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white border border-black/[0.08] shadow-sm flex items-center justify-center text-[#0c0a09] cursor-pointer transition-transform active:scale-95"
            >
              <ChevronLeft className="w-4.5 h-4.5" strokeWidth={1.6} />
            </button>

            {/* 5 Layered 3D Textured Iridescent Orbs */}
            <div className="relative flex items-center justify-center w-full overflow-hidden py-4">
              {slots.map(({ offset, orb, idx }) => {
                const isCenter = offset === 0;
                const absOff = Math.abs(offset);
                return (
                  <div
                    key={orb.id}
                    className={cn(
                      "relative flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0",
                      absOff === 2 && "hidden md:flex -mx-4 opacity-40 scale-[0.58] blur-[2px]",
                      absOff === 1 && "flex -mx-2 sm:mx-2 opacity-72 scale-[0.76] blur-[0.8px]",
                      isCenter && "z-10 mx-2 sm:mx-5 opacity-100 scale-100"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (isCenter) handleTogglePlay();
                        else {
                          audioEngine.stop();
                          setIsPlaying(false);
                          setCenterIdx(idx);
                        }
                      }}
                      aria-label={
                        isCenter
                          ? isPlaying
                            ? `Stop ${orb.label}`
                            : `Play ${orb.label}`
                          : `Select ${orb.label}`
                      }
                      className={cn(
                        "relative rounded-full overflow-hidden cursor-pointer transition-transform duration-300",
                        isCenter ? "w-44 h-44 sm:w-52 sm:h-52 hover:scale-[1.03]" : "w-28 h-28 sm:w-36 sm:h-36"
                      )}
                      style={{
                        background: orb.gradient,
                        boxShadow: isCenter
                          ? `0 24px 64px -10px ${orb.glow}, inset 0 2px 12px rgba(255,255,255,0.72), inset 0 -10px 28px rgba(0,0,0,0.28)`
                          : `0 10px 28px -8px ${orb.glow}, inset 0 1px 6px rgba(255,255,255,0.55)`,
                      }}
                    >
                      {/* Tactile swirling grain texture */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-0 orb-grain opacity-35 mix-blend-overlay",
                          isCenter && isPlaying && "animate-orb-spin"
                        )}
                      />
                      {/* Specular liquid glass highlight */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 28% 20%, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0) 48%)",
                        }}
                      />
                      {isCenter && (
                        <span className="relative z-10 w-14 h-14 rounded-full bg-white/92 backdrop-blur-md text-[#0c0a09] shadow-[0_8px_24px_rgba(0,0,0,0.22)] flex items-center justify-center mx-auto transition-transform hover:scale-105">
                          {isPlaying ? (
                            <Square className="w-4.5 h-4.5 fill-current" />
                          ) : (
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          )}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Chevron */}
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next voice orb"
              className="absolute right-0 sm:right-2 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white border border-black/[0.08] shadow-sm flex items-center justify-center text-[#0c0a09] cursor-pointer transition-transform active:scale-95"
            >
              <ChevronRight className="w-4.5 h-4.5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Minimal 2-Line Caption */}
          <div className="mt-2 min-h-[60px]">
            <h2 className="font-display text-[28px] sm:text-[34px] font-light tracking-[-0.03em] text-[#0c0a09]">
              {activeOrb.label}
            </h2>
            <p className="text-[14px] text-[#777169] mt-1 max-w-[440px] mx-auto">
              {activeOrb.caption}
            </p>
          </div>

          {/* Bottom Floating Pill Mode Switcher + Launch App */}
          <div className="mt-8 pt-6 border-t border-black/[0.06] flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-1 rounded-full bg-[#f5f3f1] p-1 border border-black/[0.05]">
              {BOTTOM_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setBottomMode(m);
                    audioEngine.stop();
                    setIsPlaying(false);
                  }}
                  className={cn(
                    "px-3 h-8 rounded-full text-[12px] transition-all cursor-pointer whitespace-nowrap",
                    bottomMode === m
                      ? "bg-white text-[#0c0a09] font-medium shadow-xs"
                      : "text-[#4e4e4e] hover:text-[#0c0a09]"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>

            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#0c0a09] text-white text-[13.5px] font-medium hover:bg-[#292524] transition-colors shrink-0"
            >
              Launch App
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} />
            </a>
          </div>
        </div>
      </div>
    </GridSection>
  );
}
