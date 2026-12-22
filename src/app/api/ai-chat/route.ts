import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IncomingMessage {
  role: "user" | "model";
  text: string;
}

const MODEL_CASCADE = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.8-flash",
  "gemini-2.5-flash",
];

const MODE_INSTRUCTIONS: Record<string, string> = {
  "General AI":
    "Answer clearly across any subject — technology, science, coding, business, creativity, and everyday life — with concise structured prose and clean bullet points.",
  "Infrastructure Architect":
    "Focus on software, SaaS, cloud runtimes, desktop apps, databases, autonomous agents, chatbots, security, and edge scaling.",
  "Code & SaaS":
    "Give sharp, production-ready code snippets inside fenced Markdown blocks plus concise architectural guidance.",
  "Deep Answers":
    "Provide structured, nuanced multi-part reasoning covering tradeoffs, key details, and concrete recommendations.",
};

const BASE_SYSTEM_INSTRUCTION =
  "You are Deducia AI, the intelligent assistant embedded inside deducia.com — Deducia, Inc.'s unified infrastructure platform for software, desktop applications, enterprise SaaS, autonomous AI agents, chatbots, developer APIs, and digital products (including DED Studio at dedstudio.deducia.com, Deducia AI on Microsoft Store, Agent DED for Windows, and voice modules). You answer ANY question clearly, accurately, and concisely across all topics. Note that the full Deducia Cloud Workspace backend at app.deducia.com is rolling out soon; if a user asks about private workspace billing or accounts, kindly note that app.deducia.com is in active rollout while continuing to help immediately in this temporary session.";

export async function POST(req: NextRequest) {
  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    ""
  ).trim();

  if (!apiKey) {
    return NextResponse.json(
      {
        reply:
          "Live AI responses are awaiting the `GEMINI_API_KEY` environment variable in Vercel Project Settings. Once added, I will answer any question instantly. Meanwhile, explore our products (`DED Studio`, `Deducia AI`, `Agent DED`) or visit [app.deducia.com](https://app.deducia.com).",
        model: "config-notice",
        configured: false,
      },
      { status: 200 }
    );
  }

  let body: { messages?: IncomingMessage[]; mode?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const sanitized = rawMessages
    .filter(
      (m): m is IncomingMessage =>
        (m?.role === "user" || m?.role === "model") &&
        typeof m?.text === "string" &&
        m.text.trim().length > 0
    )
    .slice(-16)
    .map((m) => ({
      role: m.role,
      parts: [{ text: m.text.trim().slice(0, 4000) }],
    }));

  if (sanitized.length === 0) {
    return NextResponse.json({ error: "Please enter a question or prompt." }, { status: 400 });
  }

  while (sanitized.length > 0 && sanitized[0].role !== "user") {
    sanitized.shift();
  }

  const modeExtra =
    MODE_INSTRUCTIONS[body.mode || "General AI"] || MODE_INSTRUCTIONS["General AI"];

  const payload = {
    system_instruction: {
      parts: [{ text: `${BASE_SYSTEM_INSTRUCTION}\n\nStyle directive: ${modeExtra}` }],
    },
    contents: sanitized,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
    },
  };

  let lastStatus = 502;
  let lastErrorText = "Upstream model temporarily unavailable.";

  for (const model of MODEL_CASCADE) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 16000);

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        }
      );

      clearTimeout(timeout);
      lastStatus = res.status;

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        lastErrorText = errBody.slice(0, 220) || `HTTP ${res.status}`;
        if ([404, 429, 500, 503].includes(res.status)) continue;
        break;
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p?.text || "")
          .join("")
          .trim() || "";

      if (text) {
        return NextResponse.json({ reply: text, model, configured: true });
      }
    } catch (e) {
      lastErrorText = e instanceof Error ? e.message : "Network error";
      continue;
    }
  }

  return NextResponse.json(
    {
      reply:
        "Deducia AI is momentarily busy. Please try again in a few seconds while our cloud workspace at app.deducia.com continues rolling out.",
      model: "fallback-notice",
      configured: true,
      upstreamStatus: lastStatus,
      detail: lastErrorText.slice(0, 120),
    },
    { status: 503 }
  );
}
