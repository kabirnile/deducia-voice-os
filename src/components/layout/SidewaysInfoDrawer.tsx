"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import { DEDUCIA_PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

export type DrawerTab = "products" | "about";

export function SidewaysInfoDrawer({
  isOpen,
  initialTab,
  onClose,
}: {
  isOpen: boolean;
  initialTab: DrawerTab;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [prevInit, setPrevInit] = useState(initialTab);

  if (prevInit !== initialTab) {
    setPrevInit(initialTab);
    setTab(initialTab);
  }

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Deducia Products and About"
      className="fixed inset-0 z-[90] flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/72 backdrop-blur-md transition-opacity"
      />

      {/* Right-to-Left Apple-Style Sideways Frosted Drawer */}
      <aside className="relative z-10 w-full max-w-[560px] h-[100dvh] glass-surface-strong flex flex-col border-l border-white/20">
        <div
          className="px-6 pb-4 border-b border-white/14 flex items-center justify-between gap-4"
          style={{ paddingTop: "max(1.2rem, env(safe-area-inset-top))" }}
        >
          <DeduciaBrandMark size={24} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4.5 h-4.5" strokeWidth={1.7} />
          </button>
        </div>

        {/* Sideways Tab Toggle */}
        <div className="px-6 pt-5 pb-3">
          <div className="inline-flex rounded-full bg-white/[0.06] border border-white/14 p-1">
            {(["products", "about"] as DrawerTab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "px-5 h-9 rounded-full text-[1.08rem] capitalize transition-all cursor-pointer",
                  tab === t
                    ? "bg-white text-black font-semibold"
                    : "text-white/70 hover:text-white"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto px-6 py-4 space-y-4"
          style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
        >
          {tab === "products" ? (
            <>
              <h2 className="font-script text-[2.8rem] text-white leading-none py-1">
                Product Ecosystem
              </h2>
              <p className="body-base">
                Unified software, desktop apps, SaaS infrastructure, autonomous
                agents &amp; digital products.
              </p>

              <div className="space-y-3 pt-2">
                {DEDUCIA_PRODUCTS.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl glass-surface p-5 space-y-3 hover:border-white/30 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[0.95rem] text-white/55">
                          {p.category}
                        </span>
                        <h3 className="title-card text-white">{p.name}</h3>
                      </div>
                      <span className="rounded-full bg-white/10 border border-white/18 px-3 py-1 text-[0.9rem] text-white/90 whitespace-nowrap shrink-0">
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-[1.08rem] text-white/72 leading-snug">
                      {p.tagline}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {p.external ? (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-black text-[1rem] font-semibold hover:bg-white/90"
                        >
                          Open
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={p.href}
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-black text-[1rem] font-semibold hover:bg-white/90"
                        >
                          Explore
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      {p.secondaryHref && (
                        <a
                          href={p.secondaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-pill inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[1rem]"
                        >
                          {p.secondaryLabel}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <h2 className="font-script text-[2.9rem] text-white leading-none py-1">
                About Deducia, Inc.
              </h2>
              <p className="body-lead">
                Infrastructure for Software, SaaS, AI Agents &amp; Digital
                Products.
              </p>
              <div className="rounded-2xl glass-surface p-6 space-y-4">
                <p className="body-base">
                  Founded by Kabir Hussain in Aligarh, India and engineered for
                  builders worldwide, Deducia, Inc. designs cohesive software
                  foundations — from creative desktop studios like DED Studio to
                  AI workspaces like Deducia AI, autonomous Windows agents like
                  Agent DED, cloud SaaS engines, and developer runtimes.
                </p>
                <p className="body-base">
                  Rather than shipping isolated single-purpose scripts, Deducia
                  treats software, autonomous intelligence, and digital craft as
                  one unified operating infrastructure.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl glass-surface p-4">
                  <span className="text-[0.95rem] text-white/55">Headquarters</span>
                  <p className="text-[1.2rem] text-white mt-0.5">Aligarh · Global</p>
                </div>
                <div className="rounded-2xl glass-surface p-4">
                  <span className="text-[0.95rem] text-white/55">Direct Contact</span>
                  <a href="mailto:kabirnile@gmail.com" className="block text-[1.1rem] text-white hover:underline mt-0.5 truncate">
                    kabirnile@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white text-black text-[1.1rem] font-semibold"
                >
                  Full Vision Page
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://app.deducia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill inline-flex items-center gap-2 h-11 px-5 rounded-full text-[1.1rem]"
                >
                  <Sparkles className="w-4 h-4" />
                  app.deducia.com
                </a>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
