"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, ExternalLink } from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

export function Navbar({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
  const { openAIChat, openSidewaysDrawer } = useDeduciaAI();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !overlayHero || mobileOpen;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
        solid
          ? "bg-black/75 backdrop-blur-3xl border-white/14 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          : "bg-black/22 backdrop-blur-xl border-white/10"
      )}
    >
      <div className="max-w-[1280px] mx-auto border-x border-white/[0.11] px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4 text-white">
        <Link href="/" aria-label="Deducia Home" className="shrink-0">
          <DeduciaBrandMark size={26} priority />
        </Link>

        {/* Minimal Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={() => openSidewaysDrawer("products")}
            className="px-3.5 h-9 rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            Products
          </button>
          <Link
            href="/#desktop-cinema"
            className="px-3.5 h-9 inline-flex items-center rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Cinema
          </Link>
          <Link
            href="/#ecosystem"
            className="px-3.5 h-9 inline-flex items-center rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Ecosystem
          </Link>
          <Link
            href="/developers"
            className="px-3.5 h-9 inline-flex items-center rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Developers
          </Link>
          <Link
            href="/research"
            className="px-3.5 h-9 inline-flex items-center rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Research
          </Link>
          <Link
            href="/pricing"
            className="px-3.5 h-9 inline-flex items-center rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Pricing
          </Link>
          <button
            type="button"
            onClick={() => openSidewaysDrawer("about")}
            className="px-3.5 h-9 rounded-full text-[1.15rem] text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>

        {/* Right Glass Controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openAIChat()}
            className="glass-pill inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[1.08rem] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
            AI Mode
          </button>
          <a
            href="https://app.deducia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-black text-[1.08rem] font-semibold hover:bg-white/90 transition-colors"
          >
            Launch App
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.8} />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => openAIChat()}
            aria-label="Open Deducia AI"
            className="glass-pill h-9 px-3 rounded-full text-[1.05rem] inline-flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation"
            className="w-9 h-9 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Pure Black Glass Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-black/95 backdrop-blur-3xl overflow-y-auto border-t border-white/15 text-white">
          <div className="divide-y divide-white/12 px-6 py-2 text-[1.45rem]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSidewaysDrawer("products");
              }}
              className="w-full text-left py-4 cursor-pointer"
            >
              Products &amp; Studio
            </button>
            <Link href="/agents" className="block py-4">AI Agents &amp; Chatbots</Link>
            <Link href="/developers" className="block py-4">Developers &amp; SaaS</Link>
            <Link href="/voice-os" className="block py-4">Voice OS Module</Link>
            <Link href="/docs" className="block py-4">Documentation</Link>
            <Link href="/research" className="block py-4">Research</Link>
            <Link href="/pricing" className="block py-4">Pricing</Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSidewaysDrawer("about");
              }}
              className="w-full text-left py-4 cursor-pointer"
            >
              About Deducia
            </button>
            <Link href="/contact" className="block py-4">Contact</Link>
            <div className="py-6 flex flex-col gap-3">
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 rounded-full bg-white text-black font-semibold text-[1.2rem] flex items-center justify-center gap-2"
              >
                Launch app.deducia.com
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openAIChat();
                }}
                className="glass-pill h-12 rounded-full text-[1.2rem] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Open Deducia AI
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
