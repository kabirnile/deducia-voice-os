"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  AudioLines,
  Bot,
  Code2,
  LayoutGrid,
  BookOpen,
  Activity,
  ShieldCheck,
  Building2,
  Mail,
} from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type DropdownId = "platform" | "developers" | "company" | null;

const PLATFORM_ITEMS = [
  {
    href: "/voice-os",
    title: "Deducia Voice OS",
    desc: "Expressive speech synthesis, real-time streaming & vocal direction",
    icon: AudioLines,
    tint: "bg-[#fff7ed] text-[#c2410c]",
  },
  {
    href: "/agents",
    title: "Deducia Agents",
    desc: "Autonomous voice & chat orchestration across telephony and web",
    icon: Bot,
    tint: "bg-[#eff6ff] text-[#1d4ed8]",
  },
  {
    href: "/developers",
    title: "Deducia Core API",
    desc: "Sub-75ms WebSocket, WebRTC & REST developer infrastructure",
    icon: Code2,
    tint: "bg-[#f5f3f1] text-[#0c0a09]",
  },
  {
    href: "/dashboard",
    title: "Studio Dashboard",
    desc: "Unified control plane for voices, workflows & API keys",
    icon: LayoutGrid,
    tint: "bg-[#f0fdf4] text-[#047857]",
  },
];

const DEV_ITEMS = [
  {
    href: "/developers",
    title: "API Overview",
    desc: "Streaming audio primitives & edge mesh architecture",
    icon: Code2,
  },
  {
    href: "/docs",
    title: "Interactive Docs",
    desc: "Quickstart guides, SDK references & webhook security",
    icon: BookOpen,
  },
  {
    href: "/status",
    title: "System Status",
    desc: "Live operational telemetry & regional latency metrics",
    icon: Activity,
  },
];

const COMPANY_ITEMS = [
  {
    href: "/about",
    title: "About Deducia",
    desc: "Our thesis on voice-native autonomous computing",
    icon: Building2,
  },
  {
    href: "/security",
    title: "Security & Trust",
    desc: "Guardrails, provenance, consent & zero-retention controls",
    icon: ShieldCheck,
  },
  {
    href: "/contact",
    title: "Contact Sales",
    desc: "Enterprise SLA, custom residency & solutions architecture",
    icon: Mail,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<DropdownId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownId>("platform");
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const navRef = useRef<HTMLElement | null>(null);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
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
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const toggleMenu = (id: DropdownId) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[#e5e5e5] transition-colors duration-200",
        scrolled ? "bg-white/92 backdrop-blur-md" : "bg-white/88 backdrop-blur-md"
      )}
    >
      <div className="max-w-[1280px] mx-auto border-x border-[#e5e5e5] px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Official Deducia Mark + Wordmark */}
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] rounded-md"
          aria-label="Deducia Home"
        >
          <DeduciaBrandMark size={26} priority />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1"
          onMouseLeave={() => setOpenMenu(null)}
        >
          {/* Platform Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("platform")}
          >
            <button
              type="button"
              onClick={() => toggleMenu("platform")}
              className={cn(
                "inline-flex items-center gap-1 px-3 h-9 rounded-full text-[14px] font-normal text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]/80 transition-colors cursor-pointer",
                openMenu === "platform" && "bg-[#f5f3f1] text-[#000000]"
              )}
              aria-expanded={openMenu === "platform"}
            >
              Platform
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 opacity-60 transition-transform duration-150",
                  openMenu === "platform" && "rotate-180"
                )}
                strokeWidth={1.6}
              />
            </button>
            {openMenu === "platform" && (
              <div className="absolute left-0 top-full pt-2.5 w-[560px]">
                <div className="rounded-2xl bg-white p-3 surface-playground">
                  <div className="px-3 pt-1.5 pb-2.5 flex items-center justify-between border-b border-[#e5e5e5]/80">
                    <span className="eyebrow-mono">Deducia Platform Suite</span>
                    <Link
                      href="/dashboard"
                      className="text-[12px] text-[#4e4e4e] hover:text-[#0c0a09] inline-flex items-center gap-1"
                    >
                      Launch Studio
                      <ArrowUpRight className="w-3 h-3" strokeWidth={1.6} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1 pt-2">
                    {PLATFORM_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f3f1]/85 transition-colors"
                        >
                          <span
                            className={cn(
                              "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                              item.tint
                            )}
                          >
                            <Icon className="w-4 h-4" strokeWidth={1.6} />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[14px] font-medium text-[#0c0a09] leading-snug">
                              {item.title}
                            </span>
                            <span className="block text-[12.5px] text-[#777169] leading-[1.45] mt-0.5">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/agents"
            className={cn(
              "inline-flex items-center px-3 h-9 rounded-full text-[14px] font-normal text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]/80 transition-colors",
              pathname === "/agents" && "text-[#000000] font-medium"
            )}
          >
            Agents
          </Link>

          {/* Developers Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("developers")}
          >
            <button
              type="button"
              onClick={() => toggleMenu("developers")}
              className={cn(
                "inline-flex items-center gap-1 px-3 h-9 rounded-full text-[14px] font-normal text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]/80 transition-colors cursor-pointer",
                openMenu === "developers" && "bg-[#f5f3f1] text-[#000000]"
              )}
              aria-expanded={openMenu === "developers"}
            >
              Developers
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 opacity-60 transition-transform duration-150",
                  openMenu === "developers" && "rotate-180"
                )}
                strokeWidth={1.6}
              />
            </button>
            {openMenu === "developers" && (
              <div className="absolute left-0 top-full pt-2.5 w-[310px]">
                <div className="rounded-2xl bg-white p-2 surface-playground">
                  {DEV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f3f1]/85 transition-colors"
                      >
                        <Icon
                          className="w-4 h-4 text-[#292524] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>
                          <span className="block text-[14px] font-medium text-[#0c0a09] leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-[12.5px] text-[#777169] leading-[1.4] mt-0.5">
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
            href="/research"
            className={cn(
              "inline-flex items-center px-3 h-9 rounded-full text-[14px] font-normal text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]/80 transition-colors",
              pathname === "/research" && "text-[#000000] font-medium"
            )}
          >
            Research
          </Link>

          <Link
            href="/pricing"
            className={cn(
              "inline-flex items-center px-3 h-9 rounded-full text-[14px] font-normal text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]/80 transition-colors",
              pathname === "/pricing" && "text-[#000000] font-medium"
            )}
          >
            Pricing
          </Link>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("company")}
          >
            <button
              type="button"
              onClick={() => toggleMenu("company")}
              className={cn(
                "inline-flex items-center gap-1 px-3 h-9 rounded-full text-[14px] font-normal text-[#292524] hover:text-[#000000] hover:bg-[#f5f3f1]/80 transition-colors cursor-pointer",
                openMenu === "company" && "bg-[#f5f3f1] text-[#000000]"
              )}
              aria-expanded={openMenu === "company"}
            >
              Company
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 opacity-60 transition-transform duration-150",
                  openMenu === "company" && "rotate-180"
                )}
                strokeWidth={1.6}
              />
            </button>
            {openMenu === "company" && (
              <div className="absolute right-0 top-full pt-2.5 w-[300px]">
                <div className="rounded-2xl bg-white p-2 surface-playground">
                  {COMPANY_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f3f1]/85 transition-colors"
                      >
                        <Icon
                          className="w-4 h-4 text-[#292524] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>
                          <span className="block text-[14px] font-medium text-[#0c0a09] leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-[12.5px] text-[#777169] leading-[1.4] mt-0.5">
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
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-2.5 h-9 text-[13.5px] text-[#4e4e4e] hover:text-[#0c0a09] transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.6} />
            Dashboard
          </Link>
          <span className="h-4 w-px bg-[#e5e5e5]" aria-hidden="true" />
          <Link
            href="/login"
            className="inline-flex items-center px-2.5 h-9 text-[14px] text-[#292524] hover:text-[#000000] transition-colors"
          >
            Sign in
          </Link>
          <ButtonLink href="/signup" variant="primary-black" size="sm">
            Get Started
          </ButtonLink>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#e5e5e5] text-[#0c0a09] hover:bg-[#f5f3f1] cursor-pointer"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="w-4 h-4" strokeWidth={1.6} />
          ) : (
            <Menu className="w-4 h-4" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white overflow-y-auto border-t border-[#e5e5e5]">
          <div className="divide-y divide-[#e5e5e5]">
            <div className="px-6 py-4">
              <button
                type="button"
                className="w-full flex items-center justify-between text-[15px] font-medium text-[#0c0a09] py-1 cursor-pointer"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "platform" ? null : "platform")
                }
              >
                Platform
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform",
                    mobileExpanded === "platform" && "rotate-180"
                  )}
                  strokeWidth={1.5}
                />
              </button>
              {mobileExpanded === "platform" && (
                <div className="mt-3 space-y-2.5 pl-1">
                  {PLATFORM_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1.5"
                    >
                      <span className="block text-[14.5px] font-medium text-[#0c0a09]">
                        {item.title}
                      </span>
                      <span className="block text-[12.5px] text-[#777169]">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/agents"
              className="block px-6 py-4 text-[15px] font-medium text-[#0c0a09]"
            >
              Agents
            </Link>

            <div className="px-6 py-4">
              <button
                type="button"
                className="w-full flex items-center justify-between text-[15px] font-medium text-[#0c0a09] py-1 cursor-pointer"
                onClick={() =>
                  setMobileExpanded(
                    mobileExpanded === "developers" ? null : "developers"
                  )
                }
              >
                Developers
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform",
                    mobileExpanded === "developers" && "rotate-180"
                  )}
                  strokeWidth={1.5}
                />
              </button>
              {mobileExpanded === "developers" && (
                <div className="mt-3 space-y-2.5 pl-1">
                  {DEV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1 text-[14.5px] text-[#292524]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/research"
              className="block px-6 py-4 text-[15px] font-medium text-[#0c0a09]"
            >
              Research
            </Link>
            <Link
              href="/pricing"
              className="block px-6 py-4 text-[15px] font-medium text-[#0c0a09]"
            >
              Pricing
            </Link>

            <div className="px-6 py-4">
              <button
                type="button"
                className="w-full flex items-center justify-between text-[15px] font-medium text-[#0c0a09] py-1 cursor-pointer"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "company" ? null : "company")
                }
              >
                Company
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform",
                    mobileExpanded === "company" && "rotate-180"
                  )}
                  strokeWidth={1.5}
                />
              </button>
              {mobileExpanded === "company" && (
                <div className="mt-3 space-y-2.5 pl-1">
                  {COMPANY_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1 text-[14.5px] text-[#292524]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col gap-3">
              <ButtonLink
                href="/dashboard"
                variant="primary-black"
                size="lg"
                className="w-full"
              >
                Open Voice OS Dashboard
              </ButtonLink>
              <ButtonLink
                href="/login"
                variant="secondary-white"
                size="lg"
                className="w-full"
              >
                Sign in
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
