"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { CinematicVideoTile, type MediaVideoItem } from "@/components/ui/CinematicVideoTile";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";
import {
  CINEMA_BENTO_VIDEOS,
  HOME_LOOKBOOK_STRIP_A,
  HOME_LOOKBOOK_STRIP_B,
  HOME_GALLERY_WALL,
  PILLAR_VIDEOS,
  VERTICAL_REEL_VIDEOS,
} from "@/lib/mediaManifest";
import { cn } from "@/lib/utils";

const FILTERS = [
  "All Reels",
  "Editorial Portraits",
  "Cinema 4K",
  "Vertical 9:16",
  "Voice & Motion",
] as const;

const PILLARS = [
  {
    title: "Deducia Voice OS",
    href: "/voice-os",
    specs: ["Sub-75ms", "30+ Languages", "Prosody Tags"],
    videos: PILLAR_VIDEOS.voiceOs,
    line: "Studio synthesis with living cadence.",
  },
  {
    title: "Deducia Agents",
    href: "/agents",
    specs: ["WebRTC & SIP", "Guardrails", "Tool Webhooks"],
    videos: PILLAR_VIDEOS.agents,
    line: "Autonomous voice orchestration at edge speed.",
  },
  {
    title: "Deducia Core API",
    href: "/developers",
    specs: ["WebSockets", "Typed SDKs", "BYO-LLM"],
    videos: PILLAR_VIDEOS.api,
    line: "Programmable audio kernels for builders.",
  },
];

export function CinemaBentoShowcase() {
  const { openAIChat } = useDeduciaAI();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Reels");
  const [lightboxVideo, setLightboxVideo] = useState<MediaVideoItem | null>(null);

  const visibleVideos = CINEMA_BENTO_VIDEOS.filter((v, idx) => {
    if (filter === "All Reels") return true;
    if (filter === "Vertical 9:16") return v.aspectRatio === "9:16" || idx % 3 === 1;
    if (filter === "Cinema 4K") return v.aspectRatio === "16:9" || v.aspectRatio === "21:9";
    if (filter === "Editorial Portraits") return v.aspectRatio === "4:5" || idx % 2 === 0;
    return idx % 2 === 1;
  });

  return (
    <>
      {/* BAND 3: Frameless 4K Cinema Reel — 12 Distinct Videos */}
      <GridSection id="cinema-wall" theme="subtle" className="scroll-mt-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow-mono">01 / Cinema Showcase · 12 Distinct Reels</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Crafted in 4K. Framed in Glass.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full bg-white/80 backdrop-blur-xl p-1.5 border border-black/[0.06] w-fit">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "px-3.5 h-8 rounded-full text-[12.5px] transition-all cursor-pointer",
                  filter === f
                    ? "bg-[#0c0a09] text-white font-medium"
                    : "text-[#4e4e4e] hover:text-[#0c0a09]"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Mixed-Aspect Frameless Video Masonry */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 auto-rows-auto">
          {visibleVideos.map((vid, idx) => {
            const wide =
              filter === "All Reels" && (idx === 0 || idx === 4 || idx === 9 || idx === 11);
            const tall = filter === "All Reels" && (idx === 1 || idx === 7);
            return (
              <div
                key={vid.id}
                className={cn(
                  wide && "sm:col-span-2",
                  tall && "sm:row-span-2"
                )}
              >
                <CinematicVideoTile
                  item={vid}
                  aspectOverride={
                    wide
                      ? "aspect-[16/9] sm:aspect-[21/10]"
                      : tall
                      ? "aspect-[9/16] h-full min-h-[380px]"
                      : idx % 3 === 0
                      ? "aspect-[4/5]"
                      : "aspect-[16/10]"
                  }
                  onExpand={setLightboxVideo}
                  onAskAI={(p) => openAIChat(p)}
                />
              </div>
            );
          })}
        </div>
      </GridSection>

      {/* BAND 4: Kinetic Dual-Track Image Strip + 32-Image Masonry Wall (60 Total Homepage Images) */}
      <GridSection theme="light" noPadding className="overflow-hidden">
        <div className="px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="eyebrow-mono">02 / Visual Lookbook</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              228 Visual Frames. Zero Noise.
            </h2>
          </div>
          <a
            href="https://app.deducia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0c0a09] hover:underline shrink-0"
          >
            Create in Studio
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Counter-scrolling dual-track infinite filmstrip */}
        <div className="marquee-track space-y-3 pb-10 overflow-hidden">
          <div className="animate-marquee-left gap-3 px-1.5">
            {[...HOME_LOOKBOOK_STRIP_A, ...HOME_LOOKBOOK_STRIP_A].map((img, i) => (
              <div
                key={`${img.id}-${i}`}
                className="relative w-[220px] sm:w-[270px] aspect-[4/3] rounded-[18px] overflow-hidden bg-[#141210] shrink-0 border border-black/[0.06]"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 to-transparent">
                  <span className="block font-display text-[13.5px] font-light text-white truncate">
                    {img.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right gap-3 px-1.5">
            {[...HOME_LOOKBOOK_STRIP_B, ...HOME_LOOKBOOK_STRIP_B].map((img, i) => (
              <div
                key={`${img.id}-${i}`}
                className="relative w-[190px] sm:w-[240px] aspect-[3/4] rounded-[18px] overflow-hidden bg-[#141210] shrink-0 border border-black/[0.06]"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 to-transparent">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/75">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 32-Image Frameless Masonry Grid */}
        <div className="px-5 sm:px-8 lg:px-12 pb-16 md:pb-24">
          <GlassImageGallery
            items={HOME_GALLERY_WALL}
            columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
          />
        </div>
      </GridSection>

      {/* BAND 5: Scroll-Reactive Glassmorphism Feature Cinema (6 Distinct Videos — 2 per Pillar) */}
      <GridSection theme="subtle">
        <div className="mb-10">
          <span className="eyebrow-mono">03 / Operating Architecture</span>
          <h2 className="display-section text-[#0c0a09] mt-2">
            Three Kernels. One Operating System.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex flex-col gap-3">
              <CinematicVideoTile
                item={pillar.videos[0]}
                aspectOverride="aspect-[4/5]"
                onExpand={setLightboxVideo}
                onAskAI={(p) => openAIChat(p)}
              />
              <CinematicVideoTile
                item={pillar.videos[1]}
                aspectOverride="aspect-[16/9]"
                minimal
                onExpand={setLightboxVideo}
              />
              <div className="rounded-[20px] glass-light p-5 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-[24px] font-light tracking-[-0.025em] text-[#0c0a09]">
                    {pillar.title}
                  </h3>
                  <p className="text-[13.5px] text-[#777169] mt-1">
                    {pillar.line}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {pillar.specs.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded-full bg-[#f5f3f1] font-mono text-[10.5px] text-[#292524]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={pillar.href}
                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0c0a09]"
                >
                  Explore layer
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </GridSection>

      {/* BAND 6: Tall Vertical 9:16 Swipeable Clips (8 Distinct Videos) */}
      <GridSection theme="light" noPadding>
        <div className="px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-8 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow-mono">04 / Vertical Cinema · 8 Reels</span>
            <h2 className="display-section text-[#0c0a09] mt-2">
              Built for Every Aspect Ratio.
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[#777169]">
            Swipe to explore →
          </span>
        </div>

        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-12 pb-16 md:pb-24 no-scrollbar">
          {VERTICAL_REEL_VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="snap-start shrink-0 w-[68vw] sm:w-[270px] lg:w-[285px]"
            >
              <CinematicVideoTile
                item={vid}
                aspectOverride="aspect-[9/16]"
                onExpand={setLightboxVideo}
                onAskAI={(p) => openAIChat(p)}
              />
            </div>
          ))}
        </div>
      </GridSection>

      <VideoLightboxModal
        item={lightboxVideo}
        onClose={() => setLightboxVideo(null)}
      />
    </>
  );
}
