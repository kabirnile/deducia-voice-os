"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, ArrowRight } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { CinematicVideoTile, type MediaVideoItem } from "@/components/ui/CinematicVideoTile";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";
import { DEDUCIA_PRODUCTS } from "@/lib/products";
import { DED_STUDIO_VIDEOS, SHOWCASE_VIDEOS } from "@/lib/mediaManifest";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";

export function SidewaysProductRail() {
  const { openSidewaysDrawer, openAIChat } = useDeduciaAI();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<MediaVideoItem | null>(null);

  const slide = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 460, behavior: "smooth" });
  };

  // Pick a distinct real video preview per product card (DED Studio uses its own live site MP4!)
  const cards = [
    ...DEDUCIA_PRODUCTS.map((p, idx) => ({
      ...p,
      video:
        idx === 0 && DED_STUDIO_VIDEOS[0]
          ? DED_STUDIO_VIDEOS[0]
          : idx === 1 && DED_STUDIO_VIDEOS[1]
          ? DED_STUDIO_VIDEOS[1]
          : SHOWCASE_VIDEOS[(idx + 4) % SHOWCASE_VIDEOS.length],
    })),
    {
      id: "about-deducia",
      name: "About Deducia, Inc.",
      category: "Our Story & Thesis",
      tagline: "Built in Aligarh for global software, AI agents & digital products.",
      href: "/about",
      badge: "Sideways Story",
      external: false,
      video: SHOWCASE_VIDEOS[12] || SHOWCASE_VIDEOS[0],
    },
  ];

  return (
    <GridSection theme="subtle" noPadding>
      <div className="px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="eyebrow-mono">Sideways Ecosystem</span>
          <h2 className="display-section mt-1">Products &amp; Architecture.</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Scroll products left"
            className="w-10 h-10 rounded-full glass-surface text-white flex items-center justify-center hover:bg-white/15 cursor-pointer"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Scroll products right"
            className="w-10 h-10 rounded-full glass-surface text-white flex items-center justify-center hover:bg-white/15 cursor-pointer"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Tactile Apple-Style Sideways Horizontal Track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-12 pb-16 md:pb-20 no-scrollbar"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="snap-start shrink-0 w-[86vw] sm:w-[460px] lg:w-[500px] rounded-[26px] glass-surface overflow-hidden flex flex-col"
          >
            <div className="p-3 pb-0">
              <CinematicVideoTile
                item={card.video}
                aspectOverride="aspect-video"
                minimal
                onExpand={setLightbox}
                onAskAI={(p) => openAIChat(p)}
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.98rem] text-white/58">
                    {card.category}
                  </span>
                  <span className="rounded-full bg-white/10 border border-white/18 px-3 py-0.5 text-[0.9rem] text-white/90">
                    {card.badge}
                  </span>
                </div>
                <h3 className="font-script text-[2.3rem] text-white leading-tight py-1 mt-1">
                  {card.name}
                </h3>
                <p className="body-base">{card.tagline}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {card.id === "about-deducia" ? (
                  <button
                    type="button"
                    onClick={() => openSidewaysDrawer("about")}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[1.08rem] font-semibold hover:bg-white/90 cursor-pointer"
                  >
                    Open Sideways Story
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : card.external ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[1.08rem] font-semibold hover:bg-white/90"
                  >
                    Open
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[1.08rem] font-semibold hover:bg-white/90"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
                {"secondaryHref" in card && card.secondaryHref && (
                  <a
                    href={card.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-[1.04rem]"
                  >
                    {card.secondaryLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <VideoLightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </GridSection>
  );
}
