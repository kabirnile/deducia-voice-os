"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Plus,
  ArrowUp,
  ChevronDown,
  ArrowDown,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { HERO_REEL_VIDEOS } from "@/lib/mediaManifest";
import { useDeduciaAI, type AIModeOption } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

const QUICK_PROMPTS = [
  "Explain Deducia Voice OS",
  "Design an AI calling agent",
  "Write a Python script",
  "Plan a startup strategy",
  "Check app.deducia.com status",
];

const PLACEHOLDERS = [
  "Ask Deducia anything — Voice OS, code, ideas, or launch app...",
  "Ask how to deploy sub-75ms autonomous voice agents...",
  "Ask me to draft TypeScript, Python, or system architecture...",
  "Ask anything about cinema, startups, science, or AI...",
];

const MODES: AIModeOption[] = [
  "Deducia AI Mode",
  "Voice OS Architect",
  "Deep Research",
  "Quick Answers",
];

const CLIP_DURATION_MS = 6500;

export function HeroVideoStage() {
  const { openAIChat } = useDeduciaAI();
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [promptText, setPromptText] = useState("");
  const [mode, setMode] = useState<AIModeOption>("Deducia AI Mode");
  const [plusOpen, setPlusOpen] = useState(false);
  const [modeOpen, setModeOpen] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const barRef = useRef<HTMLDivElement | null>(null);

  // Rotate hero 5-video reel continuously every 6.5s with dual-layer smooth crossfade
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((cur) => {
        setPrevIndex(cur);
        return (cur + 1) % HERO_REEL_VIDEOS.length;
      });
    }, CLIP_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  // Gentle placeholder rotation
  useEffect(() => {
    const t = window.setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  // Close menus on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setPlusOpen(false);
        setModeOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const cleaned = promptText.trim();
    if (!cleaned) {
      openAIChat(undefined, mode);
      return;
    }
    setPromptText("");
    setPlusOpen(false);
    openAIChat(cleaned, mode);
  };

  const jumpToClip = (idx: number) => {
    if (idx === activeIndex) return;
    setPrevIndex(activeIndex);
    setActiveIndex(idx);
  };

  const activeVideo = HERO_REEL_VIDEOS[activeIndex];
  const nextIndex = (activeIndex + 1) % HERO_REEL_VIDEOS.length;

  return (
    <section className="relative w-full min-h-[100svh] overflow-hidden bg-[#08080a] text-white flex flex-col justify-between">
      {/* Dual-Layer Crossfading 5-Video Continuous Auto-Play Stack */}
      <div className="pointer-events-none absolute inset-0">
        {HERO_REEL_VIDEOS.map((vid, idx) => {
          const isActive = idx === activeIndex;
          const isPrev = idx === prevIndex;
          const shouldMount = isActive || isPrev || idx === nextIndex;
          return (
            <div
              key={vid.id}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive ? "opacity-100 z-[2]" : isPrev ? "opacity-0 z-[1]" : "opacity-0 z-0"
              )}
            >
              {/* Instant high-res poster underneath so zero black flash ever occurs */}
              <img
                src={vid.poster}
                alt=""
                loading={idx === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover object-center"
              />
              {shouldMount && (
                <video
                  src={vid.src}
                  poster={vid.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={isActive ? "auto" : "metadata"}
                  className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
                />
              )}
            </div>
          );
        })}

        {/* Cinematic vignette scrims */}
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-black/58 via-black/18 to-black/78" />
        <div
          className="absolute inset-0 z-[3] opacity-55"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, transparent 25%, rgba(0,0,0,0.62) 100%)",
          }}
        />
      </div>

      {/* Continuous 1280px white hairline guide rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1280px] border-x border-white/14 z-[4]"
      />

      {/* Main Centered Hero Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-10 flex-1 flex flex-col items-center justify-center text-center">
        {/* Top Frosted Pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/14 backdrop-blur-xl border border-white/25 px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.11em] text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse-soft" />
          Deducia · AI Voice OS &amp; Cinematic Intelligence
        </div>

        {/* Giant Whisper-Thin Editorial Headline */}
        <h1 className="font-display font-light text-white tracking-[-0.045em] leading-[1.01] text-[clamp(2.85rem,6.6vw,5.4rem)] mt-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.32)]">
          Intelligence in Motion.
        </h1>

        <p className="text-[16px] sm:text-[18.5px] text-white/82 font-normal mt-4 max-w-[600px] leading-[1.5]">
          Autonomous voice infrastructure, generative visuals, and instant AI
          answers.
        </p>

        {/* FLOATING FROSTED-GLASS HERO PROMPT BAR */}
        <div ref={barRef} className="relative w-full max-w-[740px] mt-9">
          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] bg-white/86 hover:bg-white/94 focus-within:bg-white/96 backdrop-blur-2xl border border-white/75 shadow-[0_24px_70px_-12px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.95)] p-3.5 sm:p-4 transition-all duration-200 text-left"
          >
            <label htmlFor="hero-ai-prompt" className="sr-only">
              Ask Deducia anything
            </label>
            <textarea
              id="hero-ai-prompt"
              rows={2}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder={PLACEHOLDERS[placeholderIdx]}
              className="w-full min-h-[54px] max-h-[128px] bg-transparent px-2 pt-0.5 text-[15.5px] sm:text-[16.5px] text-[#0c0a09] placeholder:text-[#6b655f] focus:outline-none resize-none leading-relaxed"
            />

            {/* Bottom Toolbar Row: '+' left | Mode Pill + Solid Black Send Circle right */}
            <div className="flex items-center justify-between gap-2 pt-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setPlusOpen((p) => !p);
                    setModeOpen(false);
                  }}
                  aria-label="Quick prompts"
                  className="w-9 h-9 rounded-full border border-black/14 bg-white/75 hover:bg-white text-[#0c0a09] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus
                    className={cn(
                      "w-4 h-4 transition-transform duration-150",
                      plusOpen && "rotate-45"
                    )}
                    strokeWidth={1.8}
                  />
                </button>

                {plusOpen && (
                  <div className="absolute left-0 bottom-12 z-30 w-[270px] rounded-2xl bg-white/95 backdrop-blur-2xl border border-black/[0.08] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
                    <span className="block px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#777169]">
                      Quick Starters
                    </span>
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => {
                          setPlusOpen(false);
                          openAIChat(q, mode);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#0c0a09] hover:bg-[#f5f3f1] flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#2563eb] shrink-0" strokeWidth={1.6} />
                        <span className="truncate">{q}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setModeOpen((m) => !m);
                      setPlusOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-black/[0.05] hover:bg-black/[0.09] border border-black/[0.08] text-[12.5px] font-medium text-[#292524] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" strokeWidth={1.7} />
                    <span className="hidden sm:inline">{mode}</span>
                    <span className="sm:hidden">AI Mode</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" strokeWidth={1.6} />
                  </button>

                  {modeOpen && (
                    <div className="absolute right-0 bottom-12 z-30 w-[210px] rounded-2xl bg-white/95 backdrop-blur-2xl border border-black/[0.08] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
                      {MODES.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setMode(m);
                            setModeOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer",
                            mode === m
                              ? "bg-[#0c0a09] text-white font-medium"
                              : "text-[#292524] hover:bg-[#f5f3f1]"
                          )}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  aria-label="Submit prompt to Deducia AI Mode"
                  className="w-10 h-10 rounded-full bg-[#0c0a09] text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-[0_4px_14px_rgba(0,0,0,0.3)] cursor-pointer shrink-0"
                >
                  <ArrowUp className="w-4.5 h-4.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </form>

          {/* 2 Minimal Glass Pills Beneath Prompt Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px]"
            >
              Open Dashboard
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
            <a
              href="#cinema-wall"
              className="glass-pill inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px]"
            >
              Explore 50 HD Reels
              <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Reel Progress Hairline Bar + Active Clip Chip */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 rounded-full bg-black/38 backdrop-blur-xl border border-white/20 px-3.5 py-1.5 w-fit">
          <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[#bae6fd]">
            {activeVideo.tag}
          </span>
          <span className="w-px h-3 bg-white/25" />
          <span className="text-[12.5px] text-white/90 truncate max-w-[200px]">
            {activeVideo.title}
          </span>
        </div>

        <div
          className="flex items-center gap-2 flex-1 sm:max-w-[300px]"
          aria-label="Hero showcase reel selector"
        >
          {HERO_REEL_VIDEOS.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => jumpToClip(idx)}
              aria-label={`Play hero reel ${idx + 1}: ${vid.title}`}
              className="h-5 flex-1 flex items-center cursor-pointer group"
            >
              <span
                className={cn(
                  "block w-full rounded-full transition-all duration-300",
                  idx === activeIndex
                    ? "h-[2.5px] bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                    : "h-[1.5px] bg-white/35 group-hover:bg-white/65"
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
