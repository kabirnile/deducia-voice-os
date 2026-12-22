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
        className="absolute inset-0 bg-black/88 backdrop-blur-2xl"
      />
      <div className="relative z-10 w-full max-w-[1040px] rounded-[28px] overflow-hidden border border-white/24 bg-[#050507] shadow-[0_36px_130px_rgba(0,0,0,0.92)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/65 hover:bg-black border border-white/30 text-white flex items-center justify-center cursor-pointer"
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

        <div className="p-5 sm:p-6 border-t border-white/15 bg-black/65 backdrop-blur-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[0.95rem] text-white/60">{item.tag}</span>
            <h3 className="font-script text-[2.2rem] text-white leading-tight py-0.5">
              {item.title}
            </h3>
            <p className="text-[1.08rem] text-white/75">{item.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                openAIChat(`How can I build software or media experiences like "${item.title}" using Deducia Infrastructure?`);
              }}
              className="glass-pill inline-flex items-center gap-2 h-10 px-4 rounded-full text-[1.08rem] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Ask Deducia AI
            </button>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[1.08rem] font-semibold hover:bg-white/90"
            >
              Launch App
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
