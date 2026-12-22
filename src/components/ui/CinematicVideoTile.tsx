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
  aspectRatio: "16:9" | "9:16";
  category:
    | "children-education"
    | "software-saas"
    | "ai-robotics"
    | "cinema-drone"
    | "product-design"
    | "architecture"
    | "nature-motion"
    | "creative-studio"
    | "space-abstract"
    | "business-teams";
  tag: string;
  source?: string;
}

interface CinematicVideoTileProps {
  item: MediaVideoItem;
  className?: string;
  aspectOverride?: string;
  priority?: boolean;
  minimal?: boolean;
  onExpand?: (item: MediaVideoItem) => void;
  onAskAI?: (prompt: string) => void;
}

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
  const dockY = useTransform(scrollYProgress, [0, 1], [12, -8]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: "200px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || errored) return;
    if (inView) {
      const p = vid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      vid.pause();
    }
  }, [inView, errored]);

  return (
    <div
      ref={containerRef}
      onClick={() => onExpand?.(item)}
      className={cn(
        "group relative overflow-hidden rounded-[22px] bg-[#08080b] border border-white/[0.14] shadow-[0_18px_50px_-16px_rgba(0,0,0,0.8)] cursor-pointer select-none",
        aspectOverride || (item.aspectRatio === "9:16" ? "aspect-[9/16]" : "aspect-video"),
        className
      )}
    >
      <img
        src={item.poster}
        alt={item.title}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]",
          errored && "animate-ken-burns"
        )}
      />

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
            "absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out",
            ready && inView ? "opacity-100" : "opacity-0"
          )}
        />
      )}

      {/* Top Glass Pill */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-xl border border-white/22 px-3 py-0.5 text-[0.95rem] text-white/95">
          {item.tag}
        </span>
        {onExpand && (
          <span className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} />
          </span>
        )}
      </div>

      {/* Scroll-Reactive Frosted Glass Caption Dock */}
      {!minimal && (
        <motion.div
          style={{ y: dockY }}
          className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 glass-dock flex items-end justify-between gap-3"
        >
          <div className="min-w-0">
            <h3 className="font-script text-[1.65rem] sm:text-[2rem] text-white leading-[1.08] py-0.5 truncate">
              {item.title}
            </h3>
            <p className="text-[1.02rem] text-white/75 line-clamp-1">
              {item.subtitle}
            </p>
          </div>
          {onAskAI && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAskAI(`Tell me how Deducia Infrastructure powers projects like "${item.title}".`);
              }}
              aria-label={`Ask AI about ${item.title}`}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/28 border border-white/28 text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
