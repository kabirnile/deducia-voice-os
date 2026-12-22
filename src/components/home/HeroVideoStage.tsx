"use client";

import React, { useState, useEffect, useRef } from "react";
import { Plus, ArrowUp, ChevronDown, ExternalLink, Sparkles, ArrowDown } from "lucide-react";
import { HERO_DESKTOP_VIDEOS, HERO_MOBILE_VIDEOS } from "@/lib/mediaManifest";
import { useDeduciaAI, type AIModeOption } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

const QUICK_PROMPTS = [
  "What is Deducia Infrastructure?",
  "Compare DED Studio, Deducia AI & Agent DED",
  "Design a multi-tenant SaaS platform",
  "Write a clean Python async API client",
  "Check app.deducia.com rollout status",
];

const MODES: AIModeOption[] = [
  "General AI",
  "Infrastructure Architect",
  "Code & SaaS",
  "Deep Answers",
];

export function HeroVideoStage() {
  const { openAIChat, openSidewaysDrawer } = useDeduciaAI();
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [promptText, setPromptText] = useState("");
  const [mode, setMode] = useState<AIModeOption>("General AI");
  const [plusOpen, setPlusOpen] = useState(false);
  const [modeOpen, setModeOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  const count = Math.max(1, HERO_DESKTOP_VIDEOS.length);

  useEffect(() => {
    const t = window.setInterval(() => {
      setActiveIndex((cur) => {
        setPrevIndex(cur);
        return (cur + 1) % count;
      });
    }, 6500);
    return () => clearInterval(t);
  }, [count]);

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
    setPromptText("");
    setPlusOpen(false);
    openAIChat(cleaned || undefined, mode);
  };

  const activeDesktop = HERO_DESKTOP_VIDEOS[activeIndex] || HERO_DESKTOP_VIDEOS[0];

  return (
    <section className="relative w-full min-h-[100svh] bg-[#000000] text-white overflow-hidden flex flex-col justify-between border-b border-white/[0.11]">
      {/* DESKTOP / LAPTOP: Strictly 16:9 Widescreen Verified Videos */}
      <div className="pointer-events-none hidden md:block absolute inset-0">
        {HERO_DESKTOP_VIDEOS.map((vid, idx) => {
          const isActive = idx === activeIndex;
          const isPrev = idx === prevIndex;
          const shouldMount = isActive || isPrev || idx === (activeIndex + 1) % count;
          return (
            <div
              key={vid.id}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive ? "opacity-100 z-[2]" : isPrev ? "opacity-0 z-[1]" : "opacity-0 z-0"
              )}
            >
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
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* MOBILE: Strictly 9:16 Vertical Reel Videos (native mobile orientation) */}
      <div className="pointer-events-none md:hidden absolute inset-0">
        {HERO_MOBILE_VIDEOS.map((vid, idx) => {
          const mIdx = activeIndex % HERO_MOBILE_VIDEOS.length;
          const isActive = idx === mIdx;
          return (
            <div
              key={`mob-${vid.id}`}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                isActive ? "opacity-100 z-[2]" : "opacity-0 z-0"
              )}
            >
              <img
                src={vid.poster}
                alt=""
                loading={idx === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover object-center"
              />
              {isActive && (
                <video
                  src={vid.src}
                  poster={vid.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Crisp Minimal Localized Scrim (keeps video razor sharp & vivid, readable behind text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-b from-black/55 via-black/18 to-black/72"
      />

      {/* Continuous 1280px white hairline guide rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1280px] border-x border-white/[0.11] z-[4]"
      />

      {/* Hero Typography + Floating Dark Glass Prompt Bar */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-10 flex-1 flex flex-col items-center justify-center text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[1.02rem] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-soft" />
          Deducia, Inc. · Enterprise Infrastructure
        </span>

        <h1 className="font-script font-bold text-white text-[clamp(4rem,10vw,8.6rem)] leading-[0.96] py-2 drop-shadow-[0_10px_40px_rgba(0,0,0,0.65)]">
          Deducia.
        </h1>

        <p className="text-[clamp(1.25rem,2vw,1.72rem)] text-white/92 font-medium max-w-[740px] mt-1 leading-[1.35] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
          Infrastructure for Software, SaaS, AI Agents &amp; Digital Products.
        </p>

        {/* Floating Ultra-Sleek Dark Glass Prompt Bar */}
        <div ref={barRef} className="relative w-full max-w-[740px] mt-8">
          <form
            onSubmit={handleSubmit}
            className="rounded-[30px] glass-surface-strong p-3.5 sm:p-4 text-left transition-all"
          >
            <label htmlFor="hero-ai-input" className="sr-only">
              Ask Deducia anything
            </label>
            <textarea
              id="hero-ai-input"
              rows={2}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Ask Deducia anything — software, SaaS, AI agents, code, or DED Studio…"
              className="w-full min-h-[54px] max-h-[120px] bg-transparent px-2.5 pt-0.5 text-[1.24rem] sm:text-[1.34rem] text-white placeholder:text-white/55 focus:outline-none resize-none leading-snug"
            />

            <div className="flex items-center justify-between gap-2 pt-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setPlusOpen((p) => !p);
                    setModeOpen(false);
                  }}
                  aria-label="Quick prompt starters"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/22 text-white flex items-center justify-center cursor-pointer"
                >
                  <Plus className={cn("w-4 h-4 transition-transform", plusOpen && "rotate-45")} strokeWidth={1.8} />
                </button>

                {plusOpen && (
                  <div className="absolute left-0 bottom-12 z-30 w-[290px] rounded-2xl glass-surface-strong p-2">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => {
                          setPlusOpen(false);
                          openAIChat(q, mode);
                        }}
                        className="w-full text-left px-3.5 py-2 rounded-xl text-[1.08rem] text-white/90 hover:bg-white/12 flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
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
                    className="glass-pill inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[1.06rem] cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{mode}</span>
                    <span className="sm:hidden">AI Mode</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </button>

                  {modeOpen && (
                    <div className="absolute right-0 bottom-12 z-30 w-[230px] rounded-2xl glass-surface-strong p-1.5">
                      {MODES.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setMode(m);
                            setModeOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-3.5 py-2 rounded-xl text-[1.08rem] cursor-pointer",
                            mode === m ? "bg-white text-black font-semibold" : "text-white/85 hover:bg-white/10"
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
                  aria-label="Send to Deducia AI"
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg cursor-pointer shrink-0"
                >
                  <ArrowUp className="w-4.5 h-4.5" strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[1.1rem] font-semibold hover:bg-white/90"
            >
              Launch App
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => openSidewaysDrawer("products")}
              className="glass-pill inline-flex items-center gap-2 h-10 px-5 rounded-full text-[1.1rem] cursor-pointer"
            >
              Explore Products
            </button>
            <a
              href="#desktop-cinema"
              className="glass-pill inline-flex items-center gap-2 h-10 px-5 rounded-full text-[1.1rem]"
            >
              100 Clean Videos
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Reel Progress Hairlines */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-1 w-fit text-[1.02rem]">
          <span>{activeDesktop?.title || "Deducia Cinema"}</span>
        </div>

        <div className="flex items-center gap-2 flex-1 sm:max-w-[300px]">
          {HERO_DESKTOP_VIDEOS.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              aria-label={`Jump to reel ${idx + 1}`}
              onClick={() => {
                if (idx === activeIndex) return;
                setPrevIndex(activeIndex);
                setActiveIndex(idx);
              }}
              className="h-5 flex-1 flex items-center cursor-pointer"
            >
              <span
                className={cn(
                  "block w-full rounded-full transition-all duration-300",
                  idx === activeIndex ? "h-[2.5px] bg-white" : "h-[1.5px] bg-white/35 hover:bg-white/65"
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
