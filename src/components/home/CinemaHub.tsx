"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { CinematicVideoTile, type MediaVideoItem } from "@/components/ui/CinematicVideoTile";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";
import {
  HOME_DESKTOP_CINEMA,
  HOME_MOBILE_REELS,
  HOME_GALLERY_IMAGES,
  HOME_CLOSING_VIDEOS,
} from "@/lib/mediaManifest";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "children-education", label: "Kids & Learning" },
  { key: "software-saas", label: "Software & SaaS" },
  { key: "ai-robotics", label: "AI & Robotics" },
  { key: "cinema-drone", label: "Aerial" },
  { key: "architecture", label: "Architecture" },
  { key: "nature-motion", label: "Nature" },
  { key: "product-design", label: "Design" },
  { key: "creative-studio", label: "Studio" },
  { key: "space-abstract", label: "Space" },
  { key: "business-teams", label: "Enterprise" },
];

const SDK_SNIPPET = {
  typescript: `import { Deducia } from "@deducia/sdk";

const deducia = new Deducia({
  apiKey: process.env.DEDUCIA_API_KEY,
});

// Deploy autonomous software & agent runtime
const agent = await deducia.agents.launch({
  product: "agent-ded",
  channels: ["web", "whatsapp", "telegram", "desktop"],
  guardrails: "strict",
});

console.log(agent.status, agent.endpoint);`,
  python: `from deducia import DeduciaClient

client = DeduciaClient(api_key="ddc_live_your_key")

agent = client.agents.launch(
    product="agent-ded",
    channels=["web", "whatsapp", "telegram", "desktop"],
    guardrails="strict",
)

print(agent.status, agent.endpoint)`,
};

export function CinemaHub() {
  const { openAIChat } = useDeduciaAI();
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<MediaVideoItem | null>(null);
  const [sdkLang, setSdkLang] = useState<"typescript" | "python">("typescript");
  const [ctaIdx, setCtaIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setCtaIdx((i) => (i + 1) % Math.max(1, HOME_CLOSING_VIDEOS.length));
    }, 6500);
    return () => clearInterval(t);
  }, []);

  const filteredDesktop = HOME_DESKTOP_CINEMA.filter(
    (v) => filter === "all" || v.category === filter
  );
  const displayDesktop = filteredDesktop.length > 0 ? filteredDesktop : HOME_DESKTOP_CINEMA.slice(0, 6);

  return (
    <>
      {/* 16:9 WIDESCREEN DESKTOP CINEMA HUB (20 Verified Videos) */}
      <GridSection id="desktop-cinema" theme="light" className="scroll-mt-16">
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="eyebrow-mono">Widescreen 16:9 Cinema · 20 Clean Reels</span>
              <h2 className="display-section mt-1">Crafted in Pure Black &amp; Glass.</h2>
            </div>
            <p className="body-base max-w-[360px]">
              Strictly clean, wholesome, enterprise-grade 16:9 footage engineered
              for laptop and widescreen clarity.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setFilter(c.key)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[1.02rem] transition-all cursor-pointer",
                  filter === c.key
                    ? "bg-white text-black font-semibold"
                    : "glass-pill text-white/80"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayDesktop.map((vid, idx) => (
            <div
              key={vid.id}
              className={cn(
                filter === "all" && (idx === 0 || idx === 5 || idx === 12 || idx === 17)
                  ? "md:col-span-2"
                  : ""
              )}
            >
              <CinematicVideoTile
                item={vid}
                aspectOverride="aspect-video"
                onExpand={setLightbox}
                onAskAI={(p) => openAIChat(p)}
              />
            </div>
          ))}
        </div>
      </GridSection>

      {/* 9:16 VERTICAL MOBILE REELS STRIP (20 Distinct Reels) */}
      <GridSection theme="subtle" noPadding>
        <div className="px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-8 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow-mono">Mobile Vertical 9:16 Reels · 20 Clips</span>
            <h2 className="display-section mt-1">Swipeable Motion.</h2>
          </div>
          <span className="hidden sm:inline text-[1.08rem] text-white/60">
            Glide sideways →
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-12 pb-16 md:pb-20 no-scrollbar">
          {HOME_MOBILE_REELS.map((vid) => (
            <div key={`reel-${vid.id}`} className="snap-start shrink-0 w-[68vw] sm:w-[255px] lg:w-[270px]">
              <CinematicVideoTile
                item={vid}
                aspectOverride="aspect-[9/16]"
                onExpand={setLightbox}
                onAskAI={(p) => openAIChat(p)}
              />
            </div>
          ))}
        </div>
      </GridSection>

      {/* DRIBBBLE-STYLE VISUAL MASONRY WALL (120 Unique Clean Images) */}
      <GridSection theme="light">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="eyebrow-mono">Visual Archive · 120 Homepage Frames</span>
            <h2 className="display-section mt-1">500 Clean Enterprise Stills.</h2>
          </div>
          <a
            href="https://app.deducia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-pill inline-flex items-center gap-2 h-10 px-5 rounded-full text-[1.08rem] w-fit"
          >
            Open Cloud Studio
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <GlassImageGallery
          items={HOME_GALLERY_IMAGES}
          columns="grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
        />
      </GridSection>

      {/* DARK GLASS INFRASTRUCTURE DEVELOPER STAGE */}
      <GridSection theme="dark">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="eyebrow-mono">Developer Runtime</span>
            <h2 className="display-section">One Core API.</h2>
            <p className="body-lead">
              Ship SaaS backends, desktop integrations, autonomous agents,
              messaging bots, and optional audio modules from one cohesive SDK.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black font-semibold text-[1.12rem]"
              >
                Open Console
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openAIChat("Show me how to architect a SaaS + AI Agent backend with Deducia.", "Code & SaaS")}
                className="glass-pill inline-flex items-center gap-2 h-11 px-5 rounded-full text-[1.1rem] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Ask AI Architect
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CodeWindow
              title="Launch Autonomous Deducia Runtime"
              language={sdkLang}
              code={SDK_SNIPPET[sdkLang]}
              headerRight={
                <div className="inline-flex rounded-full bg-white/10 p-0.5 border border-white/15">
                  {(["typescript", "python"] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setSdkLang(l)}
                      className={cn(
                        "code-strict px-2.5 py-0.5 rounded-full text-[11px] cursor-pointer",
                        sdkLang === l ? "bg-white text-black font-semibold" : "text-white/70"
                      )}
                    >
                      {l === "typescript" ? "TS" : "Python"}
                    </button>
                  ))}
                </div>
              }
            />
          </div>
        </div>
      </GridSection>

      {/* CLOSING FULL-BLEED CINEMA CTA */}
      <section className="relative w-full overflow-hidden bg-[#000000] border-b border-white/[0.11]">
        <div className="pointer-events-none absolute inset-0">
          {HOME_CLOSING_VIDEOS.map((vid, idx) => (
            <div
              key={vid.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                idx === ctaIdx ? "opacity-100" : "opacity-0"
              )}
            >
              <img src={vid.poster} alt="" className="w-full h-full object-cover" />
              <video
                src={vid.src}
                poster={vid.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/62 via-black/48 to-black/78" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto border-x border-white/[0.11] px-5 sm:px-8 lg:px-12 py-24 md:py-32 text-center">
          <div className="max-w-[720px] mx-auto rounded-[32px] glass-surface-strong p-8 sm:p-14">
            <span className="eyebrow-mono">Deducia, Inc.</span>
            <h2 className="display-mega mt-2">Build Without Limits.</h2>
            <p className="body-lead mt-3">
              Software, SaaS, AI Agents &amp; Digital Products — united.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://app.deducia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-white text-black font-semibold text-[1.18rem]"
              >
                Launch app.deducia.com
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openAIChat()}
                className="glass-pill inline-flex items-center gap-2 h-12 px-7 rounded-full text-[1.18rem] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Ask Deducia AI
              </button>
            </div>
          </div>
        </div>
      </section>

      <VideoLightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
