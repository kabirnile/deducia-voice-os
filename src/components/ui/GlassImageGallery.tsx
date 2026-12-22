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
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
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
              "group relative overflow-hidden rounded-[18px] bg-[#161517] border border-black/[0.06] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]",
              img.aspect === "portrait"
                ? "aspect-[3/4]"
                : img.aspect === "landscape"
                ? "aspect-[4/3]"
                : "aspect-square"
            )}
          >
            <img
              src={img.src}
              alt={img.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
              <div className="flex justify-end">
                <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center">
                  <Maximize2 className="w-3 h-3" strokeWidth={1.7} />
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/75">
                  {img.category}
                </span>
                <span className="block font-display text-[15px] font-light text-white leading-tight truncate mt-0.5">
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
            className="absolute inset-0 bg-black/82 backdrop-blur-xl"
          />
          <div className="relative z-10 max-w-[920px] w-full rounded-[24px] overflow-hidden border border-white/25 bg-[#0a0a0c] shadow-[0_32px_100px_rgba(0,0,0,0.75)]">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full max-h-[76vh] object-contain bg-black"
            />
            <div className="px-6 py-4 border-t border-white/15 bg-black/55 backdrop-blur-xl flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-[20px] font-light text-white">
                  {selected.title}
                </p>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/65">
                  {selected.category}
                </p>
              </div>
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-4 rounded-full bg-white text-[#0c0a09] text-[12.5px] font-medium inline-flex items-center"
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
