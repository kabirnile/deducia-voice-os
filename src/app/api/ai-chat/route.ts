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
  "Deducia AI Mode":
    "Respond in a crisp Google AI Mode style: direct lead answer followed by clean structured bullet points or short sections when helpful.",
  "Voice OS Architect":
    "Focus deeply on systems architecture, ultra-low-latency audio pipelines (WebRTC, SIP, Opus, WebSockets), guardrails, and production voice agent design.",
  "Deep Research":
    "Provide analytical, structured, nuanced explanations comparing tradeoffs, technical details, and actionable takeaways.",
  "Quick Answers":
    "Be ultra-concise — deliver the sharpest possible answer in 2 to 4 short sentences or a compact bullet list.",
};

const BASE_SYSTEM_INSTRUCTION =
  "You are Deducia AI, the intelligent assistant embedded inside deducia.com (by Deducia, Inc.). You answer ANY question clearly, concisely, accurately, and helpfully across all topics — technology, science, coding, business, creative writing, everyday questions, and Deducia's AI Voice OS & autonomous agent infrastructure — in a clean Google AI Mode style with crisp formatting, short paragraphs, and bullet points. Note that the full Deducia Cloud Workspace backend at app.deducia.com is currently being finalized; if a user asks about account creation, billing, or private dashboard features, politely let them know our backend at app.deducia.com is in active rollout and they will be notified as soon as it opens, while continuing to help them immediately in this temporary session.";

export async function POST(req: NextRequest) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();

  if (!apiKey) {
    return NextResponse.json(
      {
        reply:
          "Live AI responses are awaiting the `GEMINI_API_KEY` environment variable on this deployment. Once configured in Vercel Project Settings, I will answer any question instantly. Meanwhile, explore our 4K reels or visit [app.deducia.com](https://app.deducia.com) for workspace rollout updates.",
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
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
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
    return NextResponse.json(
      { error: "Please enter a question or prompt." },
      { status: 400 }
    );
  }

  // Gemini requires conversation to start with a user turn
  while (sanitized.length > 0 && sanitized[0].role !== "user") {
    sanitized.shift();
  }

  const modeExtra =
    MODE_INSTRUCTIONS[body.mode || "Deducia AI Mode"] ||
    MODE_INSTRUCTIONS["Deducia AI Mode"];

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
        // Retry cascade on model-not-found, rate-limit, or transient unavailability
        if (
          res.status === 404 ||
          res.status === 429 ||
          res.status === 500 ||
          res.status === 503
        ) {
          continue;
        }
        break;
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p?.text || "")
          .join("")
          .trim() || "";

      if (text) {
        return NextResponse.json({
          reply: text,
          model,
          configured: true,
        });
      }
    } catch (e) {
      lastErrorText = e instanceof Error ? e.message : "Network error";
      continue;
    }
  }

  return NextResponse.json(
    {
      reply:
        "Deducia AI is momentarily busy handling requests. Please try asking again in a few seconds while our cloud backend at app.deducia.com continues rolling out.",
      model: "fallback-notice",
      configured: true,
      upstreamStatus: lastStatus,
      detail: lastErrorText.slice(0, 120),
    },
    { status: 503 }
  );
}
