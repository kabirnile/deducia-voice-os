"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Maximize2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MediaVideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  subtitle: string;
  aspectRatio: "21:9" | "16:9" | "4:5" | "9:16" | "1:1";
  category:
    | "hero-reel"
    | "cinema-editorial"
    | "portrait-reel"
    | "voice-os"
    | "agents"
    | "developers"
    | "research"
    | "lookbook"
    | "architecture";
  tag: string;
}

const ASPECT_CLASSES: Record<MediaVideoItem["aspectRatio"], string> = {
  "21:9": "aspect-[21/9]",
  "16:9": "aspect-video",
  "4:5": "aspect-[4/5]",
  "9:16": "aspect-[9/16]",
  "1:1": "aspect-square",
};

interface CinematicVideoTileProps {
  item: MediaVideoItem;
  className?: string;
  aspectOverride?: string;
  priority?: boolean;
  minimal?: boolean;
  onExpand?: (item: MediaVideoItem) => void;
  onAskAI?: (prompt: string) => void;
}

/**
 * High-performance frameless IntersectionObserver video tile.
 * - Attaches video src & plays ONLY when intersecting viewport
 * - Falls back seamlessly to animated Ken Burns poster on stall/error
 * - Includes scroll-reactive glassmorphism dock caption
 */
export function CinematicVideoTile({
  item,
  className,
  aspectOverride,
  priority = false,
  minimal = false,
  onExpand,
  onAskAI,
}: CinematicVideoTileProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(priority);
  const [ready, setReady] = useState(false);
  const [errored, setErrored] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const dockY = useTransform(scrollYProgress, [0, 1], [14, -8]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { rootMargin: "220px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || errored) return;
    if (inView) {
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // Poster fallback remains visible gracefully
        });
      }
    } else {
      vid.pause();
    }
  }, [inView, errored]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative overflow-hidden rounded-[22px] bg-[#111012] border border-white/15 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.28)] cursor-pointer select-none",
        aspectOverride || ASPECT_CLASSES[item.aspectRatio],
        className
      )}
      onClick={() => onExpand?.(item)}
    >
      {/* Guaranteed High-Res Poster Backdrop (never a black box) */}
      <img
        src={item.poster}
        alt={item.title}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]",
          errored && "animate-ken-burns"
        )}
      />

      {/* Lazy Viewport-Aware Auto-Playing Video */}
      {!errored && (
        <video
          ref={videoRef}
          src={inView ? item.src : undefined}
          poster={item.poster}
          muted
          loop
          playsInline
          autoPlay={priority}
          preload={priority ? "metadata" : "none"}
          onCanPlay={() => setReady(true)}
          onError={() => setErrored(true)}
          className={cn(
            "absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out group-hover:scale-[1.03]",
            ready && inView ? "opacity-100" : "opacity-0"
          )}
        />
      )}

      {/* Subtle top-left glass metadata chip */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/22 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.09em] text-white/92">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
          {item.tag}
        </span>

        {onExpand && (
          <span className="w-8 h-8 rounded-full bg-black/35 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} />
          </span>
        )}
      </div>

      {/* Scroll-Reactive Frosted Glass Bottom Dock */}
      {!minimal && (
        <motion.div
          style={{ y: dockY }}
          className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 glass-video-dock flex items-end justify-between gap-3"
        >
          <div className="min-w-0">
            <h3 className="font-display text-[19px] sm:text-[22px] font-light tracking-[-0.02em] text-white leading-tight truncate">
              {item.title}
            </h3>
            <p className="text-[12.5px] text-white/75 mt-0.5 line-clamp-1">
              {item.subtitle}
            </p>
          </div>
          {onAskAI && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAskAI(`Explain how to build a cinematic ${item.title} experience with Deducia Voice OS.`);
              }}
              aria-label={`Ask AI about ${item.title}`}
              className="w-8 h-8 rounded-full bg-white/18 hover:bg-white/30 border border-white/30 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
