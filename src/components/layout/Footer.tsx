"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink } from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import { FOOTER_STRIP_IMAGES, FOOTER_AMBIENT_VIDEOS } from "@/lib/mediaManifest";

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
    <footer className="relative w-full bg-[#000000] text-white border-t border-white/[0.12] overflow-hidden">
      {/* Subtle 4-panel ambient footer video previews */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-2 lg:grid-cols-4 opacity-[0.11]">
        {FOOTER_AMBIENT_VIDEOS.map((v) => (
          <div key={`ft-${v.id}`} className="relative overflow-hidden">
            <img src={v.poster} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/85 via-black/88 to-black/96" />

      <div className="relative z-10 max-w-[1280px] mx-auto border-x border-white/[0.11]">
        {/* Mini Horizontal Visual Lookbook Strip inside Footer (24 images) */}
        <div className="marquee-track py-5 border-b border-white/[0.11] overflow-hidden">
          <div className="animate-marquee-left gap-2.5 px-2">
            {[...FOOTER_STRIP_IMAGES, ...FOOTER_STRIP_IMAGES].map((img, i) => (
              <div
                key={`ft-img-${img.id}-${i}`}
                className="w-[140px] sm:w-[170px] aspect-video rounded-xl overflow-hidden border border-white/14 shrink-0 bg-[#09090b]"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="w-fit block">
              <DeduciaBrandMark size={28} />
            </Link>
            <p className="body-base max-w-[320px]">
              Infrastructure for Software, SaaS, AI Agents &amp; Digital
              Products.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href="/status" className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[0.98rem]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-soft" />
                Operational
              </Link>
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-3.5 py-1 text-[0.98rem] font-semibold"
              >
                app.deducia.com
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="pt-2 max-w-[320px]">
              {subscribed ? (
                <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[1rem]">
                  <Check className="w-3.5 h-3.5 text-[#34d399]" />
                  Subscribed to dispatches.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-10 flex-1 min-w-0 rounded-full bg-white/[0.07] border border-white/20 px-4 text-[1.08rem] text-white placeholder:text-white/45 focus:outline-none focus:border-white/50"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-full bg-white text-black text-[1.04rem] font-semibold cursor-pointer shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-script text-[1.6rem] text-white">Products</h3>
            <ul className="space-y-2 text-[1.1rem] text-white/70">
              <li><a href="https://dedstudio.deducia.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">DED Studio</a></li>
              <li><a href="https://apps.microsoft.com/detail/9P8V09H9G2SJ" target="_blank" rel="noopener noreferrer" className="hover:text-white">DED Studio (Store)</a></li>
              <li><a href="https://apps.microsoft.com/detail/9mvzzmk8xm7m" target="_blank" rel="noopener noreferrer" className="hover:text-white">Deducia AI (Store)</a></li>
              <li><a href="https://app.deducia.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Agent DED</a></li>
              <li><Link href="/voice-os" className="hover:text-white">Voice OS Module</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-script text-[1.6rem] text-white">Platform</h3>
            <ul className="space-y-2 text-[1.1rem] text-white/70">
              <li><Link href="/agents" className="hover:text-white">AI Agents</Link></li>
              <li><Link href="/developers" className="hover:text-white">SaaS &amp; APIs</Link></li>
              <li><Link href="/docs" className="hover:text-white">Documentation</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/status" className="hover:text-white">Status</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-script text-[1.6rem] text-white">Ecosystem</h3>
            <ul className="space-y-2 text-[1.1rem] text-white/70">
              <li><a href="https://screen.studio" target="_blank" rel="noopener noreferrer" className="hover:text-white">Screen Studio</a></li>
              <li><a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Supabase</a></li>
              <li><a href="https://medusajs.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">MedusaJS</a></li>
              <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Dribbble</a></li>
              <li><a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-script text-[1.6rem] text-white">Legal</h3>
            <ul className="space-y-2 text-[1.1rem] text-white/70">
              <li><Link href="/about" className="hover:text-white">About Deducia</Link></li>
              <li><Link href="/research" className="hover:text-white">Research</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/security" className="hover:text-white">Security &amp; Trust</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.11] px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[1.06rem] text-white/60">
          <p>© 2026 Deducia, Inc. All rights reserved.</p>
          <a href="mailto:kabirnile@gmail.com" className="hover:text-white">
            kabirnile@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
