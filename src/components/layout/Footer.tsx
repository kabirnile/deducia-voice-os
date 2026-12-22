"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";

const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Deducia Voice OS", href: "/voice-os" },
      { label: "Deducia Agents", href: "/agents" },
      { label: "Deducia Core API", href: "/developers" },
      { label: "Studio Dashboard", href: "/dashboard" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Developers",
    links: [
      { label: "API Documentation", href: "/docs" },
      { label: "Streaming WebSockets", href: "/docs#websockets" },
      { label: "SDK Reference", href: "/docs#sdks" },
      { label: "System Status", href: "/status" },
      { label: "GitHub", href: "https://github.com/kabirnile", external: true },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Deducia", href: "/about" },
      { label: "Research Journal", href: "/research" },
      { label: "Security & Trust", href: "/security" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Acceptable Use & Safety", href: "/security#aup" },
      { label: "Data Processing", href: "/privacy#dpa" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-white border-t border-[#e5e5e5]">
      <div className="max-w-[1280px] mx-auto border-x border-[#e5e5e5]">
        <div className="px-5 sm:px-8 lg:px-12 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand Column (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <DeduciaBrandMark size={26} />
            </Link>
            <p className="text-[14px] leading-[1.6] text-[#777169] max-w-[300px]">
              The AI Voice OS and autonomous agentic infrastructure platform by
              Deducia, Inc.
            </p>

            {/* Operational status pill */}
            <Link
              href="/status"
              className="inline-flex items-center gap-2 w-fit rounded-full bg-[#f5f3f1] border border-black/[0.06] px-3 py-1.5 text-[12px] font-mono text-[#292524] hover:bg-[#ece8e4] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse-soft" />
              All Systems Operational
            </Link>

            {/* Changelog / Newsletter */}
            <div className="pt-2 max-w-[320px]">
              <p className="eyebrow-mono mb-2">Release Dispatches</p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-[13px] text-[#047857] bg-[#ecfdf5] border border-[#a7f3d0] rounded-full px-3.5 py-2">
                  <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  Subscribed to engineering updates.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center gap-2"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address for changelog updates
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-9 flex-1 min-w-0 rounded-full border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[13.5px] text-[#0c0a09] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#0c0a09] transition-colors"
                  />
                  <button
                    type="submit"
                    className="h-9 px-4 rounded-full bg-[#000000] text-white text-[13px] font-normal hover:bg-[#292524] transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* 4 Navigation Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-4">
              <h3 className="text-[13px] font-medium text-[#0c0a09] tracking-[-0.01em]">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13.5px] text-[#777169] hover:text-[#0c0a09] transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-[13.5px] text-[#777169] hover:text-[#0c0a09] transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[#e5e5e5] px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#777169]">
          <p>
            © 2026 Deducia, Inc. All rights reserved. Built for the Agentic Voice
            Era.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/terms" className="hover:text-[#0c0a09] transition-colors">
              Terms
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[#0c0a09] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/security"
              className="hover:text-[#0c0a09] transition-colors"
            >
              Security
            </Link>
            <a
              href="mailto:kabirnile@gmail.com"
              className="hover:text-[#0c0a09] transition-colors font-mono text-[12px]"
            >
              kabirnile@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
