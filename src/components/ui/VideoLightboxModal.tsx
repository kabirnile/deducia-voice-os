"use client";

import React, { useEffect } from "react";
import { X, Sparkles, ExternalLink } from "lucide-react";
import type { MediaVideoItem } from "@/components/ui/CinematicVideoTile";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";

export function VideoLightboxModal({
  item,
  onClose,
}: {
  item: MediaVideoItem | null;
  onClose: () => void;
}) {
  const { openAIChat } = useDeduciaAI();

  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-8"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/82 backdrop-blur-xl"
      />
      <div className="relative z-10 w-full max-w-[1040px] rounded-[26px] overflow-hidden border border-white/25 bg-[#09090b] shadow-[0_32px_120px_rgba(0,0,0,0.75)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 border border-white/30 text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4.5 h-4.5" strokeWidth={1.8} />
        </button>

        <div className="relative w-full aspect-video max-h-[68vh] bg-black flex items-center justify-center">
          <video
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            loop
            playsInline
            className="w-full h-full object-contain"
          />
        </div>

        <div className="p-5 sm:p-6 border-t border-white/15 bg-black/55 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-[#bae6fd]">
              {item.tag}
            </span>
            <h3 className="font-display text-[24px] font-light text-white tracking-[-0.02em] mt-0.5">
              {item.title}
            </h3>
            <p className="text-[13.5px] text-white/75 mt-0.5">{item.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                openAIChat(
                  `How would I direct and voice a scene like "${item.title}" using Deducia Voice OS and Agents?`
                );
              }}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/18 hover:bg-white/28 border border-white/30 text-white text-[13px] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#bae6fd]" />
              Ask AI Mode
            </button>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-[#0c0a09] text-[13px] font-medium hover:bg-[#f0f0f0]"
            >
              Open Studio
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
