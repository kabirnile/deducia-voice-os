export interface DeduciaProduct {
  id: string;
  name: string;
  category: string;
  tagline: string;
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  badge: string;
  external: boolean;
}

export const DEDUCIA_PRODUCTS: DeduciaProduct[] = [
  {
    id: "ded-studio",
    name: "DED Studio",
    category: "Desktop Creative Software",
    tagline: "Screen recording, auto-zoom cursor motion & timeline studio.",
    href: "https://dedstudio.deducia.com",
    secondaryHref: "https://apps.microsoft.com/detail/9P8V09H9G2SJ",
    secondaryLabel: "Microsoft Store",
    badge: "Live · Windows & Web",
    external: true,
  },
  {
    id: "deducia-ai",
    name: "Deducia AI",
    category: "Desktop AI Workspace",
    tagline: "Intelligent assistant crafted for everyday research, code & creativity.",
    href: "https://apps.microsoft.com/detail/9mvzzmk8xm7m",
    secondaryHref: "https://app.deducia.com",
    secondaryLabel: "Web App",
    badge: "Live · Microsoft Store",
    external: true,
  },
  {
    id: "agent-ded",
    name: "Agent DED",
    category: "Autonomous Desktop Agent",
    tagline: "Goal-driven autonomous agent engineered natively for Windows.",
    href: "https://app.deducia.com",
    badge: "Launching Soon · Windows App",
    external: true,
  },
  {
    id: "saas-engine",
    name: "Deducia SaaS Engine",
    category: "Cloud Infrastructure",
    tagline: "Composable APIs, multi-tenant runtimes & enterprise deployment layers.",
    href: "/developers",
    secondaryHref: "https://app.deducia.com",
    secondaryLabel: "Open Console",
    badge: "Enterprise Core",
    external: false,
  },
  {
    id: "ai-chatbots",
    name: "AI Chatbots & Automation",
    category: "Autonomous Workflows",
    tagline: "Omnichannel agents connecting webhooks, messaging & cloud apps.",
    href: "/agents",
    badge: "Agent Layer",
    external: false,
  },
  {
    id: "voice-os",
    name: "Voice OS Module",
    category: "Sub-Module · Audio",
    tagline: "Low-latency streaming speech synthesis as one layer inside Deducia.",
    href: "/voice-os",
    badge: "Audio Sub-Module",
    external: false,
  },
];

export interface EcosystemSite {
  name: string;
  url: string;
  category: string;
  glyph: string;
}

export const ECOSYSTEM_SITES: EcosystemSite[] = [
  { name: "DED Studio", url: "https://dedstudio.deducia.com", category: "Deducia Product", glyph: "DS" },
  { name: "Deducia Cloud", url: "https://app.deducia.com", category: "Deducia App", glyph: "DC" },
  { name: "Screen Studio", url: "https://screen.studio", category: "Motion Capture", glyph: "SS" },
  { name: "Supabase", url: "https://supabase.com", category: "Database & Auth", glyph: "SB" },
  { name: "MedusaJS", url: "https://medusajs.com", category: "Commerce Core", glyph: "MJ" },
  { name: "WhatsApp", url: "https://www.whatsapp.com", category: "Messaging", glyph: "WA" },
  { name: "Telegram", url: "https://telegram.org", category: "Messaging", glyph: "TG" },
  { name: "Facebook", url: "https://www.facebook.com", category: "Social", glyph: "FB" },
  { name: "Instagram", url: "https://www.instagram.com", category: "Visual Social", glyph: "IG" },
  { name: "Dribbble", url: "https://dribbble.com", category: "Design", glyph: "DR" },
  { name: "Vercel", url: "https://vercel.com", category: "Edge Cloud", glyph: "VC" },
  { name: "Cloudflare", url: "https://www.cloudflare.com", category: "Global Edge", glyph: "CF" },
  { name: "GitHub", url: "https://github.com/kabirnile", category: "Source Code", glyph: "GH" },
  { name: "Docker", url: "https://www.docker.com", category: "Containers", glyph: "DK" },
  { name: "LiveKit", url: "https://livekit.io", category: "WebRTC", glyph: "LK" },
  { name: "Linear", url: "https://linear.app", category: "Issue Tracking", glyph: "LN" },
  { name: "Figma", url: "https://www.figma.com", category: "Interface Design", glyph: "FG" },
  { name: "Stripe", url: "https://stripe.com", category: "Payments", glyph: "ST" },
  { name: "Razorpay", url: "https://razorpay.com", category: "India Payments", glyph: "RZ" },
  { name: "Raycast", url: "https://www.raycast.com", category: "Productivity", glyph: "RC" },
  { name: "Framer", url: "https://www.framer.com", category: "Web Canvas", glyph: "FR" },
  { name: "Next.js", url: "https://nextjs.org", category: "Framework", glyph: "NX" },
];
