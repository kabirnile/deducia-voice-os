export interface VoicePersona {
  id: string;
  name: string;
  role: string;
  accent: string;
  style: string;
  gender: "female" | "male";
  latencyLabel: string;
  orbGradient: string;
  sampleLine: string;
  languages: string[];
}

export const VOICE_PERSONAS: VoicePersona[] = [
  {
    id: "aria",
    name: "Aria",
    role: "Support & Onboarding",
    accent: "Neutral US",
    style: "Warm Conversational",
    gender: "female",
    latencyLabel: "71ms",
    orbGradient: "radial-gradient(circle at 30% 30%, #a7e5d3 0%, #bae6fd 52%, #c8b8e0 100%)",
    sampleLine:
      "[calmly] Welcome to Deducia. I can check your order status, update billing details, or route you to a specialist in seconds.",
    languages: ["English", "Spanish", "French"],
  },
  {
    id: "vikram",
    name: "Vikram",
    role: "Enterprise & Narration",
    accent: "Indian English",
    style: "Measured Baritone",
    gender: "male",
    latencyLabel: "74ms",
    orbGradient: "radial-gradient(circle at 30% 30%, #93c5fd 0%, #2563eb 56%, #c8b8e0 100%)",
    sampleLine:
      "[measured] Quarterly voice infrastructure telemetry indicates median turn-taking stayed under seventy-five milliseconds across all five regions.",
    languages: ["English", "Hindi", "Arabic"],
  },
  {
    id: "elena",
    name: "Elena",
    role: "Product & Newsroom",
    accent: "Modern UK",
    style: "Crisp Editorial",
    gender: "female",
    latencyLabel: "69ms",
    orbGradient: "radial-gradient(circle at 30% 30%, #f4c5a8 0%, #f7c5cc 58%, #e2d4f0 100%)",
    sampleLine:
      "[confidently] This release introduces native WebRTC rooms, deterministic guardrail policies, and multi-region failover with zero configuration.",
    languages: ["English", "German", "French"],
  },
  {
    id: "kael",
    name: "Kael",
    role: "Realtime Telephony",
    accent: "Transatlantic",
    style: "Ultra-Fast Agent",
    gender: "male",
    latencyLabel: "68ms",
    orbGradient: "radial-gradient(circle at 30% 30%, #bae6fd 0%, #a7e5d3 60%, #7dd3fc 100%)",
    sampleLine:
      "[energetically] Got it — I have verified your account and locked in the Tuesday 10:30 AM slot. Sending confirmation right now.",
    languages: ["English", "Spanish", "German"],
  },
  {
    id: "sora",
    name: "Sora",
    role: "Global Localization",
    accent: "Multilingual",
    style: "Expressive Bright",
    gender: "female",
    latencyLabel: "73ms",
    orbGradient: "radial-gradient(circle at 30% 30%, #c8b8e0 0%, #f7c5cc 52%, #f4c5a8 100%)",
    sampleLine:
      "[warm pause] Across thirty languages, speaker warmth, breath timing, and tonal nuance remain faithful to the original performance.",
    languages: ["English", "Japanese", "French", "Hindi"],
  },
  {
    id: "rohan",
    name: "Rohan",
    role: "Developer & Docs",
    accent: "Indian English",
    style: "Clear Technical",
    gender: "male",
    latencyLabel: "70ms",
    orbGradient: "radial-gradient(circle at 30% 30%, #e7e5e4 0%, #bae6fd 56%, #93c5fd 100%)",
    sampleLine:
      "[thoughtful] Initialize a bidirectional WebSocket session, attach your webhook tool schemas, and let the acoustic kernel handle barge-in.",
    languages: ["English", "Hindi", "German"],
  },
];

export interface ScenarioPreset {
  id: string;
  label: string;
  voiceId: string;
  text: string;
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: "default",
    label: "Autonomous Support",
    voiceId: "aria",
    text: "[calmly] Welcome to Deducia Voice OS — the operating system built for machines that speak with human presence. [warm pause] Instead of stitching together fragile transcription, reasoning, and audio pipes, [confidently] Deducia unifies streaming synthesis, turn-taking intelligence, and tool execution into a single deterministic runtime. [energetically] Press play to experience live acoustic rendering right inside your browser.",
  },
  {
    id: "executive",
    label: "Executive Narration",
    voiceId: "vikram",
    text: "[measured] Reliability in voice AI is not measured by a demo clip. [warm pause] It is earned in the tenth thousandth inbound call — when background traffic surges, a caller interrupts mid-sentence, and your system still verifies identity, executes the tool, and answers within seventy-five milliseconds.",
  },
  {
    id: "launch",
    label: "Product Launch",
    voiceId: "elena",
    text: "[energetically] Introducing Deducia Voice OS two point zero. [confidently] Expressive prosody controls, native SIP and WebRTC transport, and built-in policy guardrails — all accessible through one minimal API and a real-time studio built for teams that ship.",
  },
  {
    id: "tutor",
    label: "Interactive Tutor",
    voiceId: "sora",
    text: "[calmly] Let us break down Fourier transforms together. [warm pause] Think of any sound wave — even a single spoken syllable — as a gentle chord made from pure sine tones. [thoughtful] When we separate those frequencies, machines learn to hear tone, pause, and emphasis just like you do.",
  },
  {
    id: "concierge",
    label: "Sales Concierge",
    voiceId: "kael",
    text: "[confidently] Thanks for reaching out to Deducia. [warm pause] I see your engineering team handles roughly forty thousand support calls a month. [energetically] Would you like me to prepare a reference latency plan and book a fifteen-minute architecture walkthrough for Thursday?",
  },
  {
    id: "technical",
    label: "Technical Briefing",
    voiceId: "rohan",
    text: "[measured] Our acoustic scheduler streams Opus frames over persistent WebSockets with adaptive jitter buffers. [confidently] Every utterance passes a deterministic guardrail filter before synthesis begins, eliminating unauthorized commitments before a single millisecond of audio leaves the edge.",
  },
];

export const LANGUAGES = [
  { code: "en-US", label: "English (US)" },
  { code: "en-IN", label: "English (India)" },
  { code: "en-GB", label: "English (UK)" },
  { code: "hi-IN", label: "Hindi" },
  { code: "fr-FR", label: "French" },
  { code: "es-ES", label: "Spanish" },
  { code: "de-DE", label: "German" },
  { code: "ja-JP", label: "Japanese" },
  { code: "ar-SA", label: "Arabic" },
];

export const PROSODY_TAGS = [
  "calmly",
  "confidently",
  "warm pause",
  "energetically",
  "measured",
  "thoughtful",
  "whispers",
  "urgent",
];

export interface AgentDemoProfile {
  id: string;
  name: string;
  domain: string;
  voiceId: string;
  greeting: string;
  tools: string[];
  guardrail: string;
  initialTurn: {
    user: string;
    agent: string;
    asrMs: number;
    llmMs: number;
    ttsMs: number;
    toolCall: string;
  };
  replies: string[];
}

export const AGENT_DEMO_PROFILES: AgentDemoProfile[] = [
  {
    id: "billing",
    name: "Billing & Refund Agent",
    domain: "Commerce & SaaS",
    voiceId: "aria",
    greeting:
      "Hello, this is Aria from Billing Support. Share your order ID or question and I will verify it immediately.",
    tools: ["lookup_invoice()", "issue_refund()", "send_receipt()"],
    guardrail: "Refunds above $250 require step-up approval.",
    initialTurn: {
      user: "Hi, I was charged twice on invoice INV-4821 yesterday.",
      agent:
        "I checked invoice INV-4821 and confirmed a duplicate $49 authorization. I have initiated an immediate reversal to your card ending in 8842 and emailed your receipt.",
      asrMs: 41,
      llmMs: 112,
      ttsMs: 66,
      toolCall: "issue_refund({ invoice: 'INV-4821', amount: 49 }) · 28ms",
    },
    replies: [
      "I have updated your billing notification preferences and logged confirmation ticket #DDC-9042.",
      "Your reversal reference is REV-77319. Most banks reflect the credit within 1 to 3 business days.",
      "I can also email a downloadable GST/VAT summary right now — would you like me to dispatch it?",
    ],
  },
  {
    id: "concierge",
    name: "Appointment Concierge",
    domain: "Healthcare & Clinics",
    voiceId: "kael",
    greeting:
      "Welcome to CareLine scheduling. I can book, reschedule, or confirm your upcoming visit.",
    tools: ["check_availability()", "lock_slot()", "dispatch_sms()"],
    guardrail: "No clinical diagnosis; urgent symptoms escalate to triage nurse.",
    initialTurn: {
      user: "Can I move my Friday consultation to Thursday afternoon?",
      agent:
        "Dr. Mehta has openings on Thursday at 2:30 PM and 4:15 PM. I can hold either slot and send an instant SMS confirmation.",
      asrMs: 39,
      llmMs: 98,
      ttsMs: 62,
      toolCall: "check_availability({ provider: 'dr_mehta', day: 'Thu' }) · 22ms",
    },
    replies: [
      "Done — your visit is confirmed for Thursday at 2:30 PM. A calendar link is on its way via SMS.",
      "Please arrive ten minutes early with a valid photo ID. Would you like parking directions sent as well?",
      "If any urgent symptoms appear before Thursday, say 'nurse' anytime and I will transfer you directly.",
    ],
  },
  {
    id: "support",
    name: "SaaS Technical Support",
    domain: "Developer Platforms",
    voiceId: "rohan",
    greeting:
      "Hi, I am Rohan, your technical triage agent. Share an error code or endpoint and I will inspect telemetry.",
    tools: ["query_status()", "inspect_webhook()", "create_linear_issue()"],
    guardrail: "Read-only diagnostic access; never echo secrets or bearer tokens.",
    initialTurn: {
      user: "My webhook endpoint keeps returning 401 on signature verification.",
      agent:
        "I inspected your latest delivery attempt. The header timestamp is valid, so the mismatch is likely caused by parsing JSON before reading the raw request body. Use raw UTF-8 bytes when computing the HMAC-SHA256 digest.",
      asrMs: 43,
      llmMs: 129,
      ttsMs: 68,
      toolCall: "inspect_webhook({ endpoint: 'wh_92fa' }) · 31ms",
    },
    replies: [
      "I just verified the latest retry returned HTTP 200 in 84ms. Signature validation is now passing.",
      "I can also share a TypeScript snippet for Express or Next.js App Router verification in your dashboard logs.",
      "Your incident has been closed cleanly with zero dropped events in the dead-letter queue.",
    ],
  },
  {
    id: "qualifier",
    name: "Real Estate Qualifier",
    domain: "Sales & Inbound",
    voiceId: "elena",
    greeting:
      "Good afternoon. I can check unit availability, timeline fit, and arrange a private tour.",
    tools: ["search_listings()", "score_lead()", "book_tour()"],
    guardrail: "Disclose AI assistant status clearly; quote only verified inventory.",
    initialTurn: {
      user: "Looking for a 3-bedroom residence near the metro with move-in this quarter.",
      agent:
        "We have two verified residences ready this quarter: Unit 14B with a corner terrace and Unit 9A overlooking the courtyard. Both are a six-minute walk to the station. Would you prefer a Saturday tour?",
      asrMs: 40,
      llmMs: 118,
      ttsMs: 65,
      toolCall: "search_listings({ beds: 3, moveIn: 'Q1' }) · 26ms",
    },
    replies: [
      "I have reserved a Saturday 11:00 AM viewing for Unit 14B and sent the floor plan packet to your email.",
      "Our advisor Arjun will greet you at the lobby concierge desk with updated HOA and financing terms.",
      "Let me know if you want to compare square footage across both units before the walkthrough.",
    ],
  },
];

export interface ApiCodeSample {
  id: string;
  label: string;
  method: string;
  endpoint: string;
  description: string;
  typescript: string;
  python: string;
  curl: string;
}

export const API_CODE_SAMPLES: ApiCodeSample[] = [
  {
    id: "tts-stream",
    label: "Streaming Text-to-Speech",
    method: "WSS",
    endpoint: "/v1/voice/stream",
    description: "Sub-75ms time-to-first-audio bidirectional streaming synthesis with prosody controls.",
    typescript: `import { DeduciaClient } from "@deducia/voice-os";

const deducia = new DeduciaClient({
  apiKey: process.env.DEDUCIA_API_KEY,
  region: "ap-south-1", // ap-south-1 | eu-central-1 | us-east-1
});

const stream = await deducia.voice.stream({
  model: "deducia-flash-2.0",
  voiceId: "aria",
  outputFormat: "opus_24000_64",
  text: "[calmly] Your verification code is ready. [warm pause] Please confirm to continue.",
  prosody: { stability: 0.72, expressiveness: 0.64, speed: 1.0 },
});

for await (const chunk of stream.audio) {
  player.enqueue(chunk.bytes); // TTFA ~68ms
}`,
    python: `import asyncio
from deducia import AsyncDeduciaClient

async def main() -> None:
    client = AsyncDeduciaClient(api_key="ddc_live_your_key")

    async with client.voice.stream(
        model="deducia-flash-2.0",
        voice_id="aria",
        output_format="pcm_24000",
        text="[calmly] Your verification code is ready.",
        prosody={"stability": 0.72, "expressiveness": 0.64},
    ) as stream:
        async for chunk in stream:
            output_sink.write(chunk.audio_bytes)

asyncio.run(main())`,
    curl: `curl -X POST https://api.deducia.com/v1/voice/synthesize \\
  -H "x-deducia-key: $DEDUCIA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deducia-flash-2.0",
    "voice_id": "aria",
    "text": "[confidently] Deducia Voice OS is live on the edge.",
    "output_format": "mp3_44100_128"
  }' --output response.mp3`,
  },
  {
    id: "agent-session",
    label: "Autonomous Voice Agent",
    method: "POST",
    endpoint: "/v1/agents/sessions",
    description: "Spin up a WebRTC or SIP voice agent room with deterministic tool schemas and guardrails.",
    typescript: `import { DeduciaClient } from "@deducia/voice-os";

const deducia = new DeduciaClient({
  apiKey: process.env.DEDUCIA_API_KEY,
});

const session = await deducia.agents.sessions.create({
  agentId: "agt_support_prod_01",
  transport: { type: "webrtc", bargeIn: "semantic" },
  llm: { provider: "byo", model: "your-routing-endpoint" },
  guardrails: {
    policyPack: "strict-commerce-v2",
    requireDisclosure: true,
    zeroRetention: true,
  },
  tools: ["lookup_invoice", "issue_refund", "sip_transfer"],
});

console.log(session.joinToken, session.edgeRegion);`,
    python: `from deducia import DeduciaClient

client = DeduciaClient(api_key="ddc_live_your_key")

session = client.agents.sessions.create(
    agent_id="agt_support_prod_01",
    transport={"type": "sip", "trunk_id": "trk_india_mumbai"},
    guardrails={
        "policy_pack": "strict-commerce-v2",
        "require_disclosure": True,
        "zero_retention": True,
    },
    tools=["lookup_invoice", "issue_refund"],
)

print(session.session_id, session.sip_uri)`,
    curl: `curl -X POST https://api.deducia.com/v1/agents/sessions \\
  -H "x-deducia-key: $DEDUCIA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "agt_support_prod_01",
    "transport": { "type": "webrtc", "barge_in": "semantic" },
    "guardrails": { "require_disclosure": true, "zero_retention": true }
  }'`,
  },
  {
    id: "realtime-stt",
    label: "Real-Time Speech-to-Text",
    method: "WSS",
    endpoint: "/v1/transcribe/live",
    description: "Word-level timestamps, speaker diarization, and noise-resilient streaming endpointing.",
    typescript: `import { DeduciaClient } from "@deducia/voice-os";

const deducia = new DeduciaClient({
  apiKey: process.env.DEDUCIA_API_KEY,
});

const live = await deducia.transcribe.connect({
  model: "deducia-transcribe-live",
  language: "auto",
  diarize: true,
  endpointingMs: 280,
});

live.on("transcript", (event) => {
  if (event.isFinal) {
    console.log(\`[\${event.speaker}] \${event.text} (\${event.latencyMs}ms)\`);
  }
});

micStream.pipeTo(live.writable);`,
    python: `import asyncio
from deducia import AsyncDeduciaClient

async def transcribe_call(audio_frames):
    client = AsyncDeduciaClient(api_key="ddc_live_your_key")

    async with client.transcribe.connect(
        model="deducia-transcribe-live",
        diarize=True,
        endpointing_ms=280,
    ) as ws:
        async for frame in audio_frames:
            await ws.send_audio(frame)
            async for event in ws.drain_events():
                print(event.speaker, event.text, event.words)`,
    curl: `wscat -c "wss://api.deducia.com/v1/transcribe/live?model=deducia-transcribe-live&diarize=true" \\
  -H "x-deducia-key: $DEDUCIA_API_KEY"`,
  },
  {
    id: "webhook-tool",
    label: "Tool-Calling Webhook",
    method: "POST",
    endpoint: "/webhooks/deducia",
    description: "Verify cryptographic HMAC-SHA256 signatures before running deterministic backend actions.",
    typescript: `import { verifyDeduciaSignature } from "@deducia/voice-os/webhooks";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-deducia-signature") ?? "";

  const isValid = verifyDeduciaSignature({
    rawBody,
    signature,
    secret: process.env.DEDUCIA_WEBHOOK_SECRET!,
  });

  if (!isValid) return new Response("Invalid signature", { status: 401 });

  const event = JSON.parse(rawBody);
  if (event.type === "agent.tool_call" && event.name === "lookup_invoice") {
    const invoice = await db.invoices.findById(event.args.invoiceId);
    return Response.json({ status: "ok", result: invoice });
  }
  return Response.json({ status: "ignored" });
}`,
    python: `from deducia.webhooks import verify_signature
from fastapi import FastAPI, Request, HTTPException

app = FastAPI()

@app.post("/webhooks/deducia")
async def handle_tool(request: Request):
    raw_body = await request.body()
    sig = request.headers.get("x-deducia-signature", "")

    if not verify_signature(raw_body, sig, secret=WEBHOOK_SECRET):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event = await request.json()
    return {"status": "ok", "tool": event["name"], "verified": True}`,
    curl: `curl -X POST https://your-app.com/webhooks/deducia \\
  -H "Content-Type: application/json" \\
  -H "x-deducia-signature: t=1766400000,v1=9f2c8b1a..." \\
  -d '{"type":"agent.tool_call","name":"lookup_invoice","args":{"invoiceId":"INV-4821"}}'`,
  },
];

export interface ModelTimelineItem {
  version: string;
  date: string;
  name: string;
  layer: string;
  description: string;
  metric: string;
  status: "GA" | "Active Mesh" | "Core Kernel";
}

export const MODEL_TIMELINE: ModelTimelineItem[] = [
  {
    version: "v1.0",
    date: "Q1 2025",
    name: "Acoustic Kernel",
    layer: "Transport",
    description:
      "Deterministic PCM and Opus chunking pipeline engineered for zero-jitter bidirectional WebSocket audio framing.",
    metric: "12ms frame jitter",
    status: "Core Kernel",
  },
  {
    version: "v1.4",
    date: "Q3 2025",
    name: "Deducia Neural TTS",
    layer: "Synthesis",
    description:
      "Expressive multi-speaker prosody modeling with bracketed inline direction tags and consistent speaker timbre.",
    metric: "30+ languages",
    status: "GA",
  },
  {
    version: "v1.8",
    date: "Q4 2025",
    name: "Transcribe Live ASR",
    layer: "Perception",
    description:
      "Real-time streaming transcription with semantic endpointing, speaker diarization, and noise-floor suppression.",
    metric: "42ms median ASR",
    status: "GA",
  },
  {
    version: "v2.0",
    date: "Q2 2026",
    name: "Deducia Voice OS",
    layer: "Operating Layer",
    description:
      "Unified runtime combining streaming synthesis, acoustic VAD, WebRTC transport, and barge-in interruption recovery.",
    metric: "68ms TTFA",
    status: "GA",
  },
  {
    version: "v2.2",
    date: "Q3 2026",
    name: "Agentic Workflow Runtime",
    layer: "Orchestration",
    description:
      "State-machine tool execution, policy guardrails, SIP trunk routing, and frame-accurate session replay debugging.",
    metric: "Zero-trust tools",
    status: "GA",
  },
  {
    version: "v2.5",
    date: "Q4 2026",
    name: "Sovereign Edge Mesh",
    layer: "Infrastructure",
    description:
      "Multi-region edge inference routing with explicit India (Mumbai), EU (Frankfurt), and US (Virginia) residency controls.",
    metric: "99.95% SLA target",
    status: "Active Mesh",
  },
];

export interface IndustrySolution {
  id: string;
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  kpis: Array<{ label: string; value: string }>;
  integrations: string[];
  blueprintTitle: string;
  callSample: Array<{ role: "Caller" | "Agent" | "System"; text: string }>;
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: "support",
    label: "Customer Support",
    headline: "Resolve Tier-1 & Tier-2 voice inquiries without hold queues.",
    summary:
      "Reference architecture for high-volume inbound support teams combining SIP telephony, instant CRM lookup, refund guardrails, and warm human handoff.",
    bullets: [
      "Semantic interruption handling lets callers speak naturally over long confirmations.",
      "Deterministic refund and credit ceilings block unauthorized commitments pre-synthesis.",
      "Full transcript, sentiment curve, and tool trace transfer seamlessly on SIP REFER.",
    ],
    kpis: [
      { label: "Target TTFA", value: "< 75ms" },
      { label: "Autonomous Target", value: "82–88%" },
      { label: "Policy Violations", value: "0" },
    ],
    integrations: ["SIP / VoIP", "Zendesk / Intercom", "PostgreSQL", "OpenTelemetry"],
    blueprintTitle: "Inbound Resolution Blueprint",
    callSample: [
      { role: "Caller", text: "My delivery shows delayed — can you reroute it to my office?" },
      { role: "System", text: "tool: lookup_shipment(phone_hash) → 27ms · guardrail: passed" },
      { role: "Agent", text: "I see shipment #88412 is in transit. I have updated the drop-off address and locked a morning delivery window." },
    ],
  },
  {
    id: "sales",
    label: "Outbound & Inbound Sales",
    headline: "Qualify inbound demand in under five seconds, day or night.",
    summary:
      "Deploy transparent, AI-disclosed concierge agents that answer product questions accurately, score buyer intent, and lock verified calendar slots.",
    bullets: [
      "Instant CRM hydration personalizes greetings without exposing sensitive fields.",
      "Strict pricing-sheet grounding ensures agents never invent discounts or terms.",
      "Consent-first outbound orchestration honoring regional DND and calling-window rules.",
    ],
    kpis: [
      { label: "Speed to Lead", value: "< 5 sec" },
      { label: "Calendar Sync", value: "Real-time" },
      { label: "Disclosure Rate", value: "100%" },
    ],
    integrations: ["HubSpot / Salesforce", "Cal.com / Google Cal", "WebRTC", "SMS Hooks"],
    blueprintTitle: "Inbound Qualification Blueprint",
    callSample: [
      { role: "Caller", text: "We need sub-100ms voice agents across India and Europe." },
      { role: "System", text: "tool: check_region_matrix(['IN', 'EU']) → 19ms · score: high" },
      { role: "Agent", text: "Both Mumbai and Frankfurt edge regions support residency. Let us lock a 20-minute architecture call tomorrow." },
    ],
  },
  {
    id: "operations",
    label: "Operations & Scheduling",
    headline: "Automate dispatch confirmations, bookings, and field updates.",
    summary:
      "Connect voice agents directly to scheduling databases and ERP webhooks so technicians, clinics, and logistics fleets never miss a slot change.",
    bullets: [
      "Reschedule appointments mid-call with atomic database lock checks to eliminate double-booking.",
      "Handle noisy warehouse, roadside, and mobile cellular audio using live noise-floor isolation.",
      "Push structured JSON post-call summaries directly into Slack, ERP, or Redis Streams.",
    ],
    kpis: [
      { label: "Turn Latency", value: "69ms" },
      { label: "Noise Resilience", value: "Live VAD" },
      { label: "Sync Format", value: "Typed JSON" },
    ],
    integrations: ["Redis Streams", "ERP Webhooks", "WhatsApp", "Twilio / Telnyx SIP"],
    blueprintTitle: "Field Dispatch Blueprint",
    callSample: [
      { role: "Caller", text: "Crew 4 finished early at Sector 12. Where to next?" },
      { role: "System", text: "tool: get_next_workorder('crew_4') → 23ms · updated status" },
      { role: "Agent", text: "Work order 409 is confirmed complete. Next stop is Tower C, gate 2, scheduled for 3:15 PM." },
    ],
  },
  {
    id: "education",
    label: "Education & EdTech",
    headline: "Conversational tutors that adapt pacing and tone to every learner.",
    summary:
      "Power multilingual oral assessments, guided Socratic tutoring, and accessible spoken courseware with expressive voice control.",
    bullets: [
      "Dynamic pacing from 0.7x to 1.3x helps beginners follow complex explanations comfortably.",
      "Preserve one consistent educator voice timbre across English, Hindi, Spanish, and Japanese.",
      "Strict content-safety guardrails keep every tutoring turn age-appropriate and on-curriculum.",
    ],
    kpis: [
      { label: "Languages", value: "30+" },
      { label: "Speed Range", value: "0.7x–1.3x" },
      { label: "Safety Mode", value: "Enforced" },
    ],
    integrations: ["LMS Webhooks", "Web Widget", "Mobile SDK", "RAG Curriculum"],
    blueprintTitle: "Socratic Voice Tutor Blueprint",
    callSample: [
      { role: "Caller", text: "Why does pitch rise when someone asks a question?" },
      { role: "System", text: "rag: curriculum_acoustics_04 → 34ms · pace: 0.9x" },
      { role: "Agent", text: "Great observation! Rising intonation signals openness and tells the listener their turn to respond is coming up." },
    ],
  },
  {
    id: "finance",
    label: "Financial Services",
    headline: "Auditable voice verification with zero-retention security options.",
    summary:
      "Reference banking and fintech workflows built around strict identity verification, immutable transcript trails, and regional residency isolation.",
    bullets: [
      "Zero-retention API toggle ensures raw audio never persists after session termination.",
      "Role-based guardrails prevent PIN, CVV, or raw secret collection inside LLM prompts.",
      "Immutable cryptographic audit trails ready for compliance inspection and dispute replay.",
    ],
    kpis: [
      { label: "Encryption", value: "TLS 1.3 / AES-256" },
      { label: "Retention", value: "Zero Option" },
      { label: "Residency", value: "IN / EU / US" },
    ],
    integrations: ["Private VPC Link", "HSM / KMS", "SIEM Export", "SIP TLS / SRTP"],
    blueprintTitle: "Verification & Alert Blueprint",
    callSample: [
      { role: "Caller", text: "Did I approve a wire transfer alert this morning?" },
      { role: "System", text: "tool: verify_step_up_otp() → passed · card_freeze_ready" },
      { role: "Agent", text: "I have frozen the pending transfer for your protection and opened a verified case #FIN-3029 with our fraud desk." },
    ],
  },
  {
    id: "developers",
    label: "Developer Platforms",
    headline: "Embed a programmable voice kernel directly inside your product.",
    summary:
      "Ship real-time copilot rooms, voice-driven workflows, and custom audio pipelines with minimal SDK boilerplate and predictable usage metering.",
    bullets: [
      "Bring your own LLM, embedding model, and vector store without forced platform lock-in.",
      "Inspect per-turn ASR, LLM, tool, and TTS timing breakdowns via OpenTelemetry traces.",
      "Transparent pay-as-you-go billing scales from weekend prototypes to enterprise traffic.",
    ],
    kpis: [
      { label: "SDK Size", value: "Lightweight TS/Py" },
      { label: "Protocols", value: "WSS / WebRTC" },
      { label: "Billing", value: "Pay-as-you-go" },
    ],
    integrations: ["Next.js", "TypeScript", "Python", "Docker / Kubernetes"],
    blueprintTitle: "Embedded Voice Copilot Blueprint",
    callSample: [
      { role: "Caller", text: "Summarize failed deploys from the last hour." },
      { role: "System", text: "tool: query_otel_logs(window='1h') → 38ms · stream_tts" },
      { role: "Agent", text: "One staging build failed at step three due to a missing webhook secret. Production remains healthy at 99.98%." },
    ],
  },
];

export interface ResearchArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  date: string;
  author: string;
  accent: "sky" | "lavender" | "peach";
  sections: Array<{ heading: string; body: string }>;
}

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    slug: "sub-75ms-turn-taking",
    category: "Architecture",
    title: "Achieving Sub-75ms End-to-End Turn-Taking in Conversational Voice Agents",
    summary:
      "How co-located acoustic VAD, chunked Opus framing, and speculative synthesis collapse perceived response lag below natural human conversation thresholds.",
    readTime: "7 min read",
    date: "Dec 2026",
    author: "Deducia Systems Team",
    accent: "sky",
    sections: [
      {
        heading: "Why turn-taking defines perceived intelligence",
        body: "Human conversational turns average 200ms to 300ms of silence between speakers. When a voice pipeline chains separate transcription, reasoning, and synthesis vendors over public HTTP calls, round-trip overhead alone adds 600ms to 1,400ms of dead air — causing awkward talk-over collisions and instant user fatigue.",
      },
      {
        heading: "Co-locating VAD, endpointing, and streaming synthesis",
        body: "Deducia Voice OS collapses acoustic framing onto a single regional edge node. Semantic turn detection runs directly over partial phoneme streams, allowing barge-in cancellation in under 15ms while pre-warming the next TTS buffer frame as soon as the first clause stabilizes.",
      },
      {
        heading: "Jitter resilience over real cellular networks",
        body: "Lab benchmarks on wired fiber rarely survive real-world mobile calls. Our transport scheduler prefers 24kHz Opus frames over WebRTC with adaptive jitter buffers, smoothly hiding brief packet loss without metallic robotic artifacts.",
      },
    ],
  },
  {
    slug: "voice-ai-operating-system",
    category: "Systems",
    title: "Why Voice AI Needs an Operating System, Not Another Prompt Wrapper",
    summary:
      "Prompt templates break under interruptions, tool timeouts, and policy boundaries. Real-time speech demands kernel-level scheduling, state, and observability.",
    readTime: "6 min read",
    date: "Nov 2026",
    author: "Deducia Architecture Group",
    accent: "lavender",
    sections: [
      {
        heading: "The fragility of stitched pipelines",
        body: "Teams routinely glue together five separate APIs to ship a first voice prototype. Everything looks smooth until a third-party webhook stalls for 2.2 seconds, leaving the caller in silence with no conversational filler, no timeout fallback, and no unified trace showing where time vanished.",
      },
      {
        heading: "Deterministic state machines meet neural fluency",
        body: "An operating system separates policy from phrasing. In Deducia, tool schemas, refund limits, disclosure rules, and escalation paths live in a deterministic state graph — while the LLM focuses purely on natural dialogue within verified guardrails.",
      },
      {
        heading: "Replayable acoustic observability",
        body: "Debugging audio bugs from plain text logs is impossible. Every Deducia session produces a synchronized timeline pairing waveforms, word timestamps, LLM token latency, and signed tool-call payloads so engineers can replay and fix edge cases in minutes.",
      },
    ],
  },
  {
    slug: "deterministic-tool-guardrails",
    category: "Safety",
    title: "Designing Deterministic Tool Guardrails for Autonomous Telephony Workflows",
    summary:
      "A layered architecture combining pre-synthesis policy inspection, voice consent verification, and provenance marking for regulated enterprise voice agents.",
    readTime: "8 min read",
    date: "Oct 2026",
    author: "Deducia Trust & Safety",
    accent: "peach",
    sections: [
      {
        heading: "Defending against voice prompt injection",
        body: "Spoken channels carry untrusted input straight from public phone networks. Deducia treats caller transcripts strictly as untrusted data — isolating tool execution behind schema validators, numeric policy caps, and step-up verification hooks that a clever prompt cannot override.",
      },
      {
        heading: "Consent and synthetic audio provenance",
        body: "Trustworthy voice infrastructure requires proof of permission. Custom voice profiles on Deducia require cryptographic voice-owner verification before activation, and generated outputs carry provenance metadata aligned with global disclosure mandates including India IT Rules (2026).",
      },
      {
        heading: "Auditability without unnecessary data hoarding",
        body: "Regulated teams face tension between audit logs and data minimization. By supporting configurable zero-retention audio mode alongside hashed metadata event trails, operators satisfy strict privacy requirements without sacrificing operational visibility.",
      },
    ],
  },
];

export const PRICING_TIERS = [
  {
    id: "sandbox",
    name: "Free Sandbox",
    priceMonthly: 0,
    priceAnnual: 0,
    badge: "Start Free",
    description: "Explore Deducia Voice OS Studio, test live synthesis, and prototype up to two agents.",
    cta: "Open Dashboard",
    href: "https://app.deducia.com",
    featured: false,
    features: [
      "10,000 monthly sandbox credits",
      "Access to 6 signature studio voices",
      "2 autonomous test voice agents",
      "Web Speech & Flash 2.0 testing",
      "Full API docs & TypeScript/Python SDKs",
      "Community support channels",
    ],
  },
  {
    id: "payg",
    name: "Developer Pay-As-You-Go",
    priceMonthly: 0,
    priceAnnual: 0,
    badge: "Most Flexible",
    description: "Zero monthly commitment. Pure metered usage across synthesis, transcription, and agent minutes.",
    cta: "Launch App",
    href: "https://app.deducia.com",
    featured: true,
    features: [
      "$0.00 base platform fee",
      "TTS from $0.08 / 1,000 characters",
      "Voice Agents from $0.09 / minute",
      "Realtime ASR from $0.006 / minute",
      "Full WebSocket, WebRTC & REST access",
      "Commercial rights & provenance headers",
    ],
  },
  {
    id: "scale",
    name: "Scale & Teams",
    priceMonthly: 99,
    priceAnnual: 79,
    badge: "Production",
    description: "Built for shipping teams needing SIP trunks, higher concurrency, and collaborative RBAC.",
    cta: "Launch Scale",
    href: "https://app.deducia.com",
    featured: false,
    features: [
      "25% volume discount on metered usage",
      "Up to 100 concurrent WebRTC/SIP calls",
      "Priority edge routing (IN / EU / US)",
      "Zero-retention API privacy toggle",
      "Workspace RBAC & webhook replay logs",
      "Priority email & architecture support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Sovereign",
    priceMonthly: null,
    priceAnnual: null,
    badge: "Custom SLA",
    description: "Dedicated throughput, regional data residency, SSO/SAML, and forward-deployed engineers.",
    cta: "Contact Sales",
    href: "/contact",
    featured: false,
    features: [
      "Custom committed unit economics",
      "Isolated single-tenant edge pools",
      "India, EU, or US strict residency",
      "SSO / SAML & custom DPA / SLA",
      "Custom voice provenance & audit exports",
      "Dedicated solutions architect",
    ],
  },
];

export const PRICING_FAQS = [
  {
    q: "How does pay-as-you-go metering work?",
    a: "You only pay for characters synthesized, streaming ASR audio minutes processed, and active autonomous voice agent session minutes. There is no forced monthly lock-in on the Developer tier, and spend caps can be configured directly inside the dashboard.",
  },
  {
    q: "Can I bring my own LLM, vector database, and telephony trunk?",
    a: "Yes. Deducia Core API is LLM-agnostic and natively supports standard SIP trunks (Twilio, Telnyx, Plivo, custom SBCs), WebRTC clients, and arbitrary HTTPS tool-calling webhooks.",
  },
  {
    q: "Does Deducia support zero-retention audio processing?",
    a: "Scale and Enterprise workspaces can enable Zero-Retention API mode per session or globally, ensuring raw audio streams and transcripts are processed strictly in memory and discarded after turn completion.",
  },
  {
    q: "Where are Deducia edge inference regions located?",
    a: "Our Sovereign Edge Mesh supports routing across Virginia (us-east-1), Frankfurt (eu-central-1), Mumbai (ap-south-1), Singapore (ap-southeast-1), and Tokyo (ap-northeast-1) with explicit residency pinning.",
  },
  {
    q: "Are voice cloning and AI disclosure controls included?",
    a: "Yes. Custom voice creation requires verified owner consent, and every agent blueprint includes configurable AI-disclosure prompts and synthetic content provenance headers aligned with global standards including India IT Rules (2026).",
  },
];

export const EDGE_REGIONS = [
  { city: "Virginia", code: "us-east-1", latencyMs: 24, status: "Operational", load: 34 },
  { city: "Mumbai", code: "ap-south-1", latencyMs: 28, status: "Operational", load: 41 },
  { city: "Frankfurt", code: "eu-central-1", latencyMs: 31, status: "Operational", load: 29 },
  { city: "Singapore", code: "ap-southeast-1", latencyMs: 34, status: "Operational", load: 37 },
  { city: "Tokyo", code: "ap-northeast-1", latencyMs: 39, status: "Operational", load: 22 },
];
