"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ExternalLink,
  AudioLines,
  Bot,
  Code2,
  BookOpen,
  Activity,
  ShieldCheck,
  Building2,
  Mail,
} from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

type DropdownId = "platform" | "developers" | "company" | null;

const PLATFORM_ITEMS = [
  {
    href: "/voice-os",
    title: "Deducia Voice OS",
    desc: "Expressive speech synthesis, 3D orb studio & 4K reels",
    icon: AudioLines,
  },
  {
    href: "/agents",
    title: "Deducia Agents",
    desc: "Autonomous voice orchestration over SIP & WebRTC",
    icon: Bot,
  },
  {
    href: "/developers",
    title: "Deducia Core API",
    desc: "Sub-75ms WebSocket, WebRTC & typed SDKs",
    icon: Code2,
  },
];

const DEV_ITEMS = [
  { href: "/developers", title: "API Overview", desc: "Edge mesh & SDKs", icon: Code2 },
  { href: "/docs", title: "Interactive Docs", desc: "WebSockets & webhooks", icon: BookOpen },
  { href: "/status", title: "System Status", desc: "Regional latency metrics", icon: Activity },
];

const COMPANY_ITEMS = [
  { href: "/about", title: "About Deducia", desc: "Vision & thesis", icon: Building2 },
  { href: "/security", title: "Security & Trust", desc: "Consent & guardrails", icon: ShieldCheck },
  { href: "/contact", title: "Contact", desc: "Enterprise & partnerships", icon: Mail },
];

export function Navbar({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
  const { openAIChat } = useDeduciaAI();
  const [openMenu, setOpenMenu] = useState<DropdownId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const navRef = useRef<HTMLElement | null>(null);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const darkGlass = overlayHero && !scrolled && !mobileOpen;

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        darkGlass
          ? "bg-black/25 backdrop-blur-xl border-b border-white/15 text-white"
          : "bg-white/82 backdrop-blur-2xl border-b border-black/[0.08] text-[#0c0a09] shadow-[0_1px_12px_rgba(0,0,0,0.03)]"
      )}
    >
      <div
        className={cn(
          "max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4 transition-colors",
          darkGlass ? "border-x border-white/12" : "border-x border-[#e5e5e5]/80"
        )}
      >
        <Link href="/" aria-label="Deducia Home" className="shrink-0">
          <DeduciaBrandMark
            variant={darkGlass ? "white" : "color"}
            size={26}
            priority
          />
        </Link>

        {/* Desktop Minimal Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1"
          onMouseLeave={() => setOpenMenu(null)}
        >
          {/* Platform */}
          <div className="relative" onMouseEnter={() => setOpenMenu("platform")}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "platform" ? null : "platform")}
              className={cn(
                "inline-flex items-center gap-1 px-3 h-9 rounded-full text-[13.5px] transition-colors cursor-pointer",
                darkGlass
                  ? "text-white/85 hover:text-white hover:bg-white/10"
                  : "text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]"
              )}
              aria-expanded={openMenu === "platform"}
            >
              Platform
              <ChevronDown className={cn("w-3.5 h-3.5 opacity-65 transition-transform", openMenu === "platform" && "rotate-180")} strokeWidth={1.6} />
            </button>
            {openMenu === "platform" && (
              <div className="absolute left-0 top-full pt-2.5 w-[340px]">
                <div className="rounded-2xl bg-white/92 backdrop-blur-2xl border border-white/80 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.18)] text-[#0c0a09]">
                  {PLATFORM_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f3f1] transition-colors"
                      >
                        <Icon className="w-4 h-4 mt-0.5 text-[#0c0a09] shrink-0" strokeWidth={1.5} />
                        <span>
                          <span className="block text-[13.5px] font-medium leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-[12px] text-[#777169] mt-0.5">
                            {item.desc}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#cinema-wall"
            className={cn(
              "inline-flex items-center px-3 h-9 rounded-full text-[13.5px] transition-colors",
              darkGlass
                ? "text-white/85 hover:text-white hover:bg-white/10"
                : "text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]"
            )}
          >
            Showcase
          </Link>

          {/* Developers */}
          <div className="relative" onMouseEnter={() => setOpenMenu("developers")}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "developers" ? null : "developers")}
              className={cn(
                "inline-flex items-center gap-1 px-3 h-9 rounded-full text-[13.5px] transition-colors cursor-pointer",
                darkGlass
                  ? "text-white/85 hover:text-white hover:bg-white/10"
                  : "text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]"
              )}
              aria-expanded={openMenu === "developers"}
            >
              Developers
              <ChevronDown className={cn("w-3.5 h-3.5 opacity-65 transition-transform", openMenu === "developers" && "rotate-180")} strokeWidth={1.6} />
            </button>
            {openMenu === "developers" && (
              <div className="absolute left-0 top-full pt-2.5 w-[280px]">
                <div className="rounded-2xl bg-white/92 backdrop-blur-2xl border border-white/80 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.18)] text-[#0c0a09]">
                  {DEV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link key={item.href} href={item.href} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f3f1]">
                        <Icon className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                        <span>
                          <span className="block text-[13.5px] font-medium">{item.title}</span>
                          <span className="block text-[12px] text-[#777169]">{item.desc}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/research"
            className={cn(
              "inline-flex items-center px-3 h-9 rounded-full text-[13.5px] transition-colors",
              darkGlass
                ? "text-white/85 hover:text-white hover:bg-white/10"
                : "text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]"
            )}
          >
            Research
          </Link>

          <Link
            href="/pricing"
            className={cn(
              "inline-flex items-center px-3 h-9 rounded-full text-[13.5px] transition-colors",
              darkGlass
                ? "text-white/85 hover:text-white hover:bg-white/10"
                : "text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]"
            )}
          >
            Pricing
          </Link>

          {/* Company */}
          <div className="relative" onMouseEnter={() => setOpenMenu("company")}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "company" ? null : "company")}
              className={cn(
                "inline-flex items-center gap-1 px-3 h-9 rounded-full text-[13.5px] transition-colors cursor-pointer",
                darkGlass
                  ? "text-white/85 hover:text-white hover:bg-white/10"
                  : "text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]"
              )}
              aria-expanded={openMenu === "company"}
            >
              Company
              <ChevronDown className={cn("w-3.5 h-3.5 opacity-65 transition-transform", openMenu === "company" && "rotate-180")} strokeWidth={1.6} />
            </button>
            {openMenu === "company" && (
              <div className="absolute right-0 top-full pt-2.5 w-[270px]">
                <div className="rounded-2xl bg-white/92 backdrop-blur-2xl border border-white/80 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.18)] text-[#0c0a09]">
                  {COMPANY_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link key={item.href} href={item.href} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f3f1]">
                        <Icon className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                        <span>
                          <span className="block text-[13.5px] font-medium">{item.title}</span>
                          <span className="block text-[12px] text-[#777169]">{item.desc}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions: AI Mode Popup + External app.deducia.com */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openAIChat()}
            className={cn(
              "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] transition-all cursor-pointer",
              darkGlass
                ? "bg-white/14 hover:bg-white/24 border border-white/25 text-white backdrop-blur-md"
                : "bg-[#f5f3f1] hover:bg-[#ece8e4] border border-black/[0.06] text-[#0c0a09]"
            )}
          >
            <Sparkles className={cn("w-3.5 h-3.5", darkGlass ? "text-[#bae6fd]" : "text-[#2563eb]")} strokeWidth={1.7} />
            AI Mode
          </button>

          <a
            href="https://app.deducia.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center h-9 px-3.5 rounded-full text-[13.5px] transition-colors",
              darkGlass
                ? "text-white/90 hover:text-white"
                : "text-[#292524] hover:text-[#000000]"
            )}
          >
            Dashboard
          </a>

          <a
            href="https://app.deducia.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[13.5px] font-medium transition-all active:scale-[0.98]",
              darkGlass
                ? "bg-white text-[#0c0a09] hover:bg-[#f0f0f0]"
                : "bg-[#0c0a09] text-white hover:bg-[#292524]"
            )}
          >
            Launch App
            <ExternalLink className="w-3 h-3" strokeWidth={1.8} />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => openAIChat()}
            aria-label="Open Deducia AI Mode"
            className={cn(
              "h-9 px-3 rounded-full text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer",
              darkGlass
                ? "bg-white/18 border border-white/30 text-white"
                : "bg-[#f5f3f1] border border-black/[0.06] text-[#0c0a09]"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.7} />
            AI
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className={cn(
              "w-9 h-9 rounded-full inline-flex items-center justify-center border cursor-pointer",
              darkGlass
                ? "border-white/30 text-white bg-white/10"
                : "border-[#e5e5e5] text-[#0c0a09] bg-white"
            )}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white/96 backdrop-blur-2xl overflow-y-auto border-t border-[#e5e5e5] text-[#0c0a09]">
          <div className="divide-y divide-[#e5e5e5]">
            <Link href="/voice-os" className="block px-6 py-4 text-[15px] font-medium">Deducia Voice OS</Link>
            <Link href="/agents" className="block px-6 py-4 text-[15px] font-medium">Deducia Agents</Link>
            <Link href="/developers" className="block px-6 py-4 text-[15px] font-medium">Core API &amp; SDKs</Link>
            <Link href="/docs" className="block px-6 py-4 text-[15px] font-medium">API Docs</Link>
            <Link href="/#cinema-wall" className="block px-6 py-4 text-[15px] font-medium">Cinema Showcase</Link>
            <Link href="/research" className="block px-6 py-4 text-[15px] font-medium">Research</Link>
            <Link href="/pricing" className="block px-6 py-4 text-[15px] font-medium">Pricing</Link>
            <Link href="/about" className="block px-6 py-4 text-[15px] font-medium">About</Link>
            <Link href="/security" className="block px-6 py-4 text-[15px] font-medium">Security &amp; Trust</Link>
            <Link href="/contact" className="block px-6 py-4 text-[15px] font-medium">Contact</Link>
            <div className="p-6 flex flex-col gap-3">
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 rounded-full bg-[#0c0a09] text-white text-[14.5px] font-medium flex items-center justify-center gap-2"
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
                className="h-11 rounded-full bg-[#f5f3f1] text-[#0c0a09] text-[14.5px] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#2563eb]" />
                Open AI Mode Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
