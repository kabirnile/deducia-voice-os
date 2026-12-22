import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";

const PROTOCOLS = [
  {
    name: "WebRTC",
    tag: "Transport",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3.5 9h17M3.5 15h17" />
      </svg>
    ),
  },
  {
    name: "SIP / VoIP",
    tag: "Telephony",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6.5 4h3l1.5 4.5-2.2 1.5a12 12 0 0 0 5.2 5.2l1.5-2.2L20 14.5v3a2 2 0 0 1-2 2C10.8 19.5 4.5 13.2 4.5 6a2 2 0 0 1 2-2Z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    tag: "SDK",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 10h5M10 10v6.5M16.8 11.2c-.8-.6-2.3-.5-2.6.6-.3 1.1 1.4 1.3 2.2 1.8.9.5 1 2.2-.3 2.7-1 .4-2.1.1-2.7-.5" />
      </svg>
    ),
  },
  {
    name: "Python",
    tag: "SDK",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3c-3 0-3 1.5-3 3v2h6V6h-2" />
        <path d="M9 8H6a3 3 0 0 0-3 3v3c0 1.5 1 2 2.5 2H9" />
        <path d="M12 21c3 0 3-1.5 3-3v-2H9v2h2" />
        <path d="M15 16h3a3 3 0 0 0 3-3v-3c0-1.5-1-2-2.5-2H15" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    tag: "Framework",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 16V8l7.5 10M15 8v4" />
      </svg>
    ),
  },
  {
    name: "Docker",
    tag: "Runtime",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="10" width="3" height="3" />
        <rect x="8" y="10" width="3" height="3" />
        <rect x="12" y="10" width="3" height="3" />
        <rect x="8" y="6" width="3" height="3" />
        <path d="M3 13.5h17c-.5 4-3.5 6.5-8.5 6.5S3.5 17.5 3 13.5Z" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    tag: "Storage",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.6 3.1 3 7 3s7-1.4 7-3V6M5 12v6c0 1.6 3.1 3 7 3s7-1.4 7-3v-6" />
      </svg>
    ),
  },
  {
    name: "Redis Streams",
    tag: "Queues",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4 3 8.5 12 13l9-4.5L12 4Z" />
        <path d="m3 12.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
      </svg>
    ),
  },
  {
    name: "Cloudflare Edge",
    tag: "Routing",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6.5 17.5h11a3.5 3.5 0 0 0 .5-7 5.5 5.5 0 0 0-10.7-1.2A4 4 0 0 0 6.5 17.5Z" />
      </svg>
    ),
  },
  {
    name: "OpenTelemetry",
    tag: "Traces",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
      </svg>
    ),
  },
  {
    name: "REST & WSS",
    tag: "Protocols",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
      </svg>
    ),
  },
  {
    name: "LLM-Agnostic",
    tag: "BYO Model",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      </svg>
    ),
  },
];

export function EcosystemLogoWall() {
  return (
    <GridSection theme="light" noPadding>
      <div className="px-5 sm:px-8 lg:px-12 py-8 border-b border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="eyebrow-mono">
          Built for Native Ecosystem &amp; Protocol Interoperability
        </p>
        <span className="font-mono text-[11px] text-[#a8a29e]">
          ZERO LOCK-IN ARCHITECTURE
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 bg-[#e5e5e5] gap-px">
        {PROTOCOLS.map((item) => (
          <div
            key={item.name}
            className="bg-white hover:bg-[#faf9f8] transition-colors px-5 py-7 flex flex-col items-center justify-center text-center gap-2 text-[#292524]"
          >
            <span className="text-[#4e4e4e]">{item.icon}</span>
            <span className="text-[13.5px] font-medium tracking-[-0.01em] text-[#0c0a09]">
              {item.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#a8a29e]">
              {item.tag}
            </span>
          </div>
        ))}
      </div>

      <div className="px-5 sm:px-8 lg:px-12 py-5 border-t border-[#e5e5e5] flex items-center justify-between gap-4">
        <p className="text-[13px] text-[#777169]">
          Deploy alongside your existing VPC, SIP carrier, vector store, and
          observability stack.
        </p>
        <Link
          href="/developers"
          className="group hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0c0a09] hover:underline shrink-0"
        >
          Explore protocol architecture
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        </Link>
      </div>
    </GridSection>
  );
}
