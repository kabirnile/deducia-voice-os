"use client";

import React, { useState, useEffect } from "react";
import { X, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MediaImageItem {
  id: string;
  src: string;
  title: string;
  category: string;
  aspect: "portrait" | "landscape" | "square";
}

export function GlassImageGallery({
  items,
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
  className,
}: {
  items: MediaImageItem[];
  columns?: string;
  className?: string;
}) {
  const [selected, setSelected] = useState<MediaImageItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <div className={cn("grid gap-2.5 sm:gap-3.5", columns, className)}>
        {items.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setSelected(img)}
            className={cn(
              "group relative overflow-hidden rounded-[18px] bg-[#0a0a0e] border border-white/[0.12] cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-white",
              img.aspect === "portrait" ? "aspect-[3/4]" : "aspect-video"
            )}
          >
            <img
              src={img.src}
              alt={img.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
              <div className="flex justify-end">
                <span className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-md border border-white/25 text-white flex items-center justify-center">
                  <Maximize2 className="w-3 h-3" strokeWidth={1.7} />
                </span>
              </div>
              <div className="min-w-0">
                <span className="block text-[0.88rem] text-white/70 truncate">
                  {img.category}
                </span>
                <span className="block text-[1.15rem] text-white leading-tight truncate">
                  {img.title}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-8"
        >
          <div
            aria-hidden="true"
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-black/88 backdrop-blur-2xl"
          />
          <div className="relative z-10 max-w-[960px] w-full rounded-[26px] overflow-hidden border border-white/22 bg-[#050507] shadow-[0_32px_120px_rgba(0,0,0,0.9)]">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/65 hover:bg-black border border-white/30 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full max-h-[76vh] object-contain bg-black"
            />
            <div className="px-6 py-4 border-t border-white/15 glass-dock flex items-center justify-between gap-3">
              <div>
                <p className="font-script text-[1.8rem] text-white leading-none py-0.5">
                  {selected.title}
                </p>
                <p className="text-[1rem] text-white/65">{selected.category}</p>
              </div>
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-full bg-white text-black text-[1.08rem] font-semibold inline-flex items-center"
              >
                Open Studio
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
