"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink } from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";

const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Deducia Voice OS", href: "/voice-os", external: false },
      { label: "Deducia Agents", href: "/agents", external: false },
      { label: "Deducia Core API", href: "/developers", external: false },
      { label: "Cloud Dashboard", href: "https://app.deducia.com", external: true },
      { label: "Pricing", href: "/pricing", external: false },
    ],
  },
  {
    heading: "Developers",
    links: [
      { label: "API Documentation", href: "/docs", external: false },
      { label: "Streaming WebSockets", href: "/docs#websockets", external: false },
      { label: "SDK Reference", href: "/docs#sdks", external: false },
      { label: "System Status", href: "/status", external: false },
      { label: "GitHub", href: "https://github.com/kabirnile", external: true },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Deducia", href: "/about", external: false },
      { label: "Research Journal", href: "/research", external: false },
      { label: "Security & Trust", href: "/security", external: false },
      { label: "Contact Us", href: "/contact", external: false },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms", external: false },
      { label: "Privacy Policy", href: "/privacy", external: false },
      { label: "Acceptable Use", href: "/security#aup", external: false },
      { label: "Data Processing", href: "/privacy#dpa", external: false },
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
        <div className="px-5 sm:px-8 lg:px-12 py-14 md:py-18 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <DeduciaBrandMark size={26} />
            </Link>
            <p className="text-[13.5px] leading-[1.6] text-[#777169] max-w-[290px]">
              Intelligence in motion. Autonomous voice infrastructure and
              cinematic AI by Deducia, Inc.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/status"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f3f1] border border-black/[0.06] px-3 py-1.5 text-[11.5px] font-mono text-[#292524] hover:bg-[#ece8e4]"
              >
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse-soft" />
                Operational
              </Link>
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0c0a09] text-white px-3 py-1.5 text-[11.5px] font-mono hover:bg-[#292524]"
              >
                app.deducia.com
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="pt-1 max-w-[310px]">
              <p className="eyebrow-mono mb-2">Release Dispatches</p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-[12.5px] text-[#047857] bg-[#ecfdf5] border border-[#a7f3d0] rounded-full px-3.5 py-2">
                  <Check className="w-3.5 h-3.5" />
                  Subscribed.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-9 flex-1 min-w-0 rounded-full border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[13px] focus:outline-none focus:border-[#0c0a09]"
                  />
                  <button
                    type="submit"
                    className="h-9 px-4 rounded-full bg-[#0c0a09] text-white text-[12.5px] hover:bg-[#292524] cursor-pointer shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-3.5">
              <h3 className="text-[13px] font-medium text-[#0c0a09]">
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

        <div className="border-t border-[#e5e5e5] px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#777169]">
          <p>© 2026 Deducia, Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/terms" className="hover:text-[#0c0a09]">Terms</Link>
            <Link href="/privacy" className="hover:text-[#0c0a09]">Privacy</Link>
            <Link href="/security" className="hover:text-[#0c0a09]">Security</Link>
            <a href="mailto:kabirnile@gmail.com" className="hover:text-[#0c0a09] font-mono text-[12px]">
              kabirnile@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
