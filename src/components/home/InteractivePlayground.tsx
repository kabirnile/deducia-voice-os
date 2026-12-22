"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Square,
  ArrowUpRight,
  Mic,
  PhoneCall,
  Send,
  Sparkles,
  CheckCircle2,
  Volume2,
  Globe2,
  AudioWaveform,
  Waves,
} from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { PastelOrb } from "@/components/ui/PastelOrb";
import { AcousticCanvas } from "@/components/ui/AcousticCanvas";
import { audioEngine } from "@/lib/audioEngine";
import {
  VOICE_PERSONAS,
  SCENARIO_PRESETS,
  LANGUAGES,
  PROSODY_TAGS,
  AGENT_DEMO_PROFILES,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type PlaygroundTab =
  | "tts"
  | "agents"
  | "stt"
  | "cloning"
  | "dubbing"
  | "fx";

const TABS: Array<{ id: PlaygroundTab; label: string; glow: string }> = [
  {
    id: "tts",
    label: "Text to Speech",
    glow: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(186,230,253,0.55), rgba(167,229,211,0.32) 45%, transparent 78%)",
  },
  {
    id: "agents",
    label: "Voice Agents",
    glow: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(147,197,253,0.52), rgba(200,184,224,0.34) 45%, transparent 78%)",
  },
  {
    id: "stt",
    label: "Realtime STT",
    glow: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(167,229,211,0.52), rgba(186,230,253,0.28) 45%, transparent 78%)",
  },
  {
    id: "cloning",
    label: "Voice Cloning",
    glow: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(200,184,224,0.5), rgba(247,197,204,0.32) 45%, transparent 78%)",
  },
  {
    id: "dubbing",
    label: "Multilingual Dubbing",
    glow: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(244,197,168,0.52), rgba(200,184,224,0.3) 45%, transparent 78%)",
  },
  {
    id: "fx",
    label: "Sound & Audio FX",
    glow: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(247,197,204,0.52), rgba(244,197,168,0.3) 45%, transparent 78%)",
  },
];

const STT_STREAM_TOKENS = [
  { t: "00.12s", speaker: "Caller", word: "Hi," },
  { t: "00.38s", speaker: "Caller", word: "I need to" },
  { t: "00.74s", speaker: "Caller", word: "reschedule" },
  { t: "01.18s", speaker: "Caller", word: "my onboarding call" },
  { t: "01.66s", speaker: "Caller", word: "to Thursday morning" },
  { t: "02.08s", speaker: "Caller", word: "Mumbai time." },
  { t: "02.52s", speaker: "Agent", word: "Checking Thursday availability" },
  { t: "03.05s", speaker: "Agent", word: "across ap-south-1 now." },
];

const DUBBING_SAMPLES = [
  {
    code: "en",
    lang: "English (Source)",
    voiceId: "elena",
    text: "Welcome to Deducia Voice OS. Every syllable stays warm, expressive, and synchronized across borders.",
  },
  {
    code: "hi",
    lang: "Hindi (Localized)",
    voiceId: "vikram",
    text: "Deducia Voice OS mein aapka swagat hai. Har shabd spasht, samvedansheel aur sahaj sunai deta hai.",
  },
  {
    code: "fr",
    lang: "French (Localized)",
    voiceId: "sora",
    text: "Bienvenue dans Deducia Voice OS. Chaque phrase conserve la chaleur et la nuance de la voix originale.",
  },
  {
    code: "es",
    lang: "Spanish (Localized)",
    voiceId: "aria",
    text: "Bienvenido a Deducia Voice OS. Cada frase mantiene el ritmo, la emocion y la claridad natural.",
  },
];

const FX_PRESETS: Array<{
  id: "chime" | "whoosh" | "pulse" | "modem" | "ambient";
  label: string;
  prompt: string;
  duration: string;
}> = [
  {
    id: "chime",
    label: "Agent Connect Chime",
    prompt: "Warm minimalist harmonic chime signalling WebRTC session ready",
    duration: "1.8s · 48kHz",
  },
  {
    id: "whoosh",
    label: "Context Transition Sweep",
    prompt: "Subtle bandpass acoustic sweep for voice agent handoff transition",
    duration: "1.8s · 48kHz",
  },
  {
    id: "pulse",
    label: "Low Acoustic Pulse",
    prompt: "Soft sub-bass resonance cue indicating tool execution completion",
    duration: "1.8s · 48kHz",
  },
  {
    id: "modem",
    label: "Telemetry Handshake",
    prompt: "Crisp five-tone sine confirmation sequence for SIP relay ack",
    duration: "1.8s · 48kHz",
  },
  {
    id: "ambient",
    label: "Studio Room Pad",
    prompt: "Feather-light sustained sine triad ambience for hold-queue comfort",
    duration: "1.8s · 48kHz",
  },
];

export function InteractivePlayground() {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>("tts");
  const [script, setScript] = useState(SCENARIO_PRESETS[0].text);
  const [activeScenario, setActiveScenario] = useState(SCENARIO_PRESETS[0].id);
  const [selectedVoice, setSelectedVoice] = useState("aria");
  const [selectedLang, setSelectedLang] = useState("en-US");
  const [selectedModel, setSelectedModel] = useState<"flash" | "neural">("neural");
  const [isPlaying, setIsPlaying] = useState(false);
  const [amplitude, setAmplitude] = useState(0);

  // Voice Agent simulator state
  const [agentProfileId, setAgentProfileId] = useState(AGENT_DEMO_PROFILES[0].id);
  const [callActive, setCallActive] = useState(false);
  const [agentInput, setAgentInput] = useState("");
  const [chatLog, setChatLog] = useState<
    Array<{ role: "user" | "agent" | "tool"; text: string; meta?: string }>
  >([]);
  const [replyCursor, setReplyCursor] = useState(0);

  // STT simulator state
  const [sttRunning, setSttRunning] = useState(false);
  const [sttCount, setSttCount] = useState(4);

  // Cloning simulator state
  const [cloningStep, setCloningStep] = useState<1 | 2 | 3>(1);

  // Dubbing state
  const [dubLang, setDubLang] = useState("hi");

  // FX state
  const [selectedFx, setSelectedFx] = useState<
    "chime" | "whoosh" | "pulse" | "modem" | "ambient"
  >("chime");

  useEffect(() => {
    return () => audioEngine.stop();
  }, []);

  useEffect(() => {
    if (!sttRunning) return;
    const timer = window.setInterval(() => {
      setSttCount((prev) => {
        if (prev >= STT_STREAM_TOKENS.length) {
          setSttRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 620);
    return () => clearInterval(timer);
  }, [sttRunning]);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];
  const currentAgent =
    AGENT_DEMO_PROFILES.find((a) => a.id === agentProfileId) ||
    AGENT_DEMO_PROFILES[0];

  const handleStopAll = () => {
    audioEngine.stop();
    setIsPlaying(false);
    setAmplitude(0);
  };

  const handleTabChange = (tab: PlaygroundTab) => {
    handleStopAll();
    setActiveTab(tab);
  };

  const handlePlayTTS = (overrideText?: string, overrideVoice?: string) => {
    if (isPlaying) {
      handleStopAll();
      return;
    }
    const textToSpeak = overrideText ?? script;
    const voiceToUse = overrideVoice ?? selectedVoice;
    audioEngine.speak(
      textToSpeak,
      voiceToUse,
      {
        speed: selectedModel === "flash" ? 1.06 : 0.98,
        expressiveness: selectedModel === "neural" ? 0.72 : 0.5,
        lang: selectedLang,
      },
      {
        onStart: () => setIsPlaying(true),
        onAmplitude: (lvl) => setAmplitude(lvl),
        onEnd: () => {
          setIsPlaying(false);
          setAmplitude(0);
        },
      }
    );
  };

  const handleInsertTag = (tag: string) => {
    setScript((prev) => `${prev.trimEnd()} [${tag}] `);
  };

  const handleSelectScenario = (scenarioId: string) => {
    const sc = SCENARIO_PRESETS.find((s) => s.id === scenarioId);
    if (!sc) return;
    handleStopAll();
    setActiveScenario(sc.id);
    setSelectedVoice(sc.voiceId);
    setScript(sc.text);
  };

  const handleStartCall = () => {
    if (callActive) {
      handleStopAll();
      setCallActive(false);
      return;
    }
    setCallActive(true);
    setReplyCursor(0);
    const { initialTurn } = currentAgent;
    setChatLog([
      { role: "agent", text: currentAgent.greeting, meta: "Greeting · 62ms" },
      { role: "user", text: initialTurn.user, meta: `ASR ${initialTurn.asrMs}ms` },
      { role: "tool", text: initialTurn.toolCall },
      {
        role: "agent",
        text: initialTurn.agent,
        meta: `LLM ${initialTurn.llmMs}ms · TTS ${initialTurn.ttsMs}ms`,
      },
    ]);
    audioEngine.speak(
      initialTurn.agent,
      currentAgent.voiceId,
      { speed: 1.02, expressiveness: 0.58 },
      {
        onStart: () => setIsPlaying(true),
        onAmplitude: (lvl) => setAmplitude(lvl),
        onEnd: () => {
          setIsPlaying(false);
          setAmplitude(0);
        },
      }
    );
  };

  const handleSendAgentReply = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = agentInput.trim();
    if (!msg) return;
    setAgentInput("");
    const agentReply =
      currentAgent.replies[replyCursor % currentAgent.replies.length];
    setReplyCursor((c) => c + 1);
    setChatLog((prev) => [
      ...prev,
      { role: "user", text: msg, meta: "ASR 38ms" },
      {
        role: "tool",
        text: `${currentAgent.tools[replyCursor % currentAgent.tools.length]} · verified · 24ms`,
      },
      { role: "agent", text: agentReply, meta: "LLM 108ms · TTS 64ms" },
    ]);
    audioEngine.speak(
      agentReply,
      currentAgent.voiceId,
      { speed: 1.02, expressiveness: 0.6 },
      {
        onStart: () => setIsPlaying(true),
        onAmplitude: (lvl) => setAmplitude(lvl),
        onEnd: () => {
          setIsPlaying(false);
          setAmplitude(0);
        },
      }
    );
  };

  const handlePlayFx = () => {
    if (isPlaying) {
      handleStopAll();
      return;
    }
    setIsPlaying(true);
    audioEngine.playFxPreset(
      selectedFx,
      (lvl) => setAmplitude(lvl),
      () => {
        setIsPlaying(false);
        setAmplitude(0);
      }
    );
  };

  return (
    <GridSection
      theme="light"
      showCrosshairs={false}
      innerClassName="px-4 sm:px-8 lg:px-12 pt-4 pb-16 md:pb-24"
    >
      {/* Top Mode Selector Tabs */}
      <div className="flex justify-center mb-6">
        <div
          role="tablist"
          aria-label="Deducia Voice OS Interactive Demos"
          className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-[#f5f3f1] p-1.5 border border-black/[0.05] shadow-[rgba(0,0,0,0.03)_0px_1px_2px_inset]"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleTabChange(tab.id)}
                className={cn(
                  "px-3.5 sm:px-4 h-9 rounded-full text-[13px] sm:text-[13.5px] transition-all duration-150 cursor-pointer whitespace-nowrap",
                  active
                    ? "bg-white text-[#0c0a09] font-medium shadow-[rgba(0,0,0,0.22)_0px_0px_1px_0px,rgba(0,0,0,0.05)_0px_2px_6px_0px]"
                    : "text-[#4e4e4e] hover:text-[#0c0a09]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Elevated Playground Container w/ Ambient Pastel Edge Aura */}
      <div className="relative max-w-[1060px] mx-auto">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -bottom-5 top-12 rounded-[36px] blur-2xl opacity-75 transition-all duration-700"
          style={{ background: currentTabMeta.glow }}
        />

        <div className="relative rounded-[24px] surface-playground overflow-hidden">
          {/* TAB 1: TEXT TO SPEECH */}
          {activeTab === "tts" && (
            <div>
              {/* Top Preset Scenario Pills & Inline Tags */}
              <div className="px-5 sm:px-7 pt-5 pb-3 border-b border-[#e5e5e5]/80 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="eyebrow-mono mr-1.5">Scenarios</span>
                  {SCENARIO_PRESETS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectScenario(sc.id)}
                      className={cn(
                        "px-2.5 py-1 rounded-full text-[12px] transition-colors cursor-pointer",
                        activeScenario === sc.id
                          ? "bg-[#0c0a09] text-white"
                          : "bg-[#f5f3f1] text-[#4e4e4e] hover:bg-[#ece8e4] hover:text-[#0c0a09]"
                      )}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="eyebrow-mono mr-1.5">Prosody Tags</span>
                  {PROSODY_TAGS.slice(0, 6).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleInsertTag(tag)}
                      className="px-2 py-0.5 rounded-md bg-[#f3efff] border border-[#ddd6fe] text-[#5b21b6] font-mono text-[11px] hover:bg-[#e9e3ff] transition-colors cursor-pointer"
                    >
                      [{tag}]
                    </button>
                  ))}
                </div>
              </div>

              {/* Editable Script Canvas */}
              <div className="px-5 sm:px-7 pt-5 pb-4">
                <label htmlFor="deducia-playground-script" className="sr-only">
                  Voice synthesis script editor
                </label>
                <textarea
                  id="deducia-playground-script"
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  rows={4}
                  maxLength={1200}
                  className="w-full min-h-[144px] resize-none bg-transparent text-[16.5px] sm:text-[17.5px] leading-[1.68] text-[#0c0a09] placeholder:text-[#a8a29e] focus:outline-none"
                  placeholder="Type your script and insert expressive [calmly] or [confidently] direction tags..."
                />
              </div>

              {/* Voice Persona Selector Grid */}
              <div className="px-5 sm:px-7 pb-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {VOICE_PERSONAS.map((voice) => {
                    const active = selectedVoice === voice.id;
                    return (
                      <button
                        key={voice.id}
                        type="button"
                        onClick={() => setSelectedVoice(voice.id)}
                        className={cn(
                          "group text-left p-2.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-2.5",
                          active
                            ? "border-[#0c0a09] bg-[#faf9f8] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                            : "border-[#e5e5e5] bg-white hover:border-[#cfcfcf] hover:bg-[#faf9f8]"
                        )}
                      >
                        <PastelOrb
                          size={30}
                          gradient={voice.orbGradient}
                          pulsing={active && isPlaying}
                        />
                        <div className="min-w-0">
                          <span className="block text-[13px] font-medium text-[#0c0a09] leading-tight truncate">
                            {voice.name}
                          </span>
                          <span className="block text-[10.5px] font-mono text-[#777169] leading-tight mt-0.5 truncate">
                            {voice.latencyLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Controls Bar */}
              <div className="border-t border-[#e5e5e5] bg-[#faf9f8]/75 px-5 sm:px-7 py-3.5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    aria-label="Select voice language"
                    value={selectedLang}
                    onChange={(e) => setSelectedLang(e.target.value)}
                    className="h-9 rounded-full border border-[#e5e5e5] bg-white px-3 text-[12.5px] text-[#292524] focus:outline-none focus:border-[#0c0a09] cursor-pointer"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.label}
                      </option>
                    ))}
                  </select>

                  <div className="inline-flex rounded-full bg-[#efedea] p-0.5 border border-black/[0.04]">
                    <button
                      type="button"
                      onClick={() => setSelectedModel("neural")}
                      className={cn(
                        "px-3 h-8 rounded-full text-[12px] transition-all cursor-pointer",
                        selectedModel === "neural"
                          ? "bg-white text-[#0c0a09] font-medium shadow-xs"
                          : "text-[#4e4e4e]"
                      )}
                    >
                      Neural v2
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedModel("flash")}
                      className={cn(
                        "px-3 h-8 rounded-full text-[12px] transition-all cursor-pointer",
                        selectedModel === "flash"
                          ? "bg-white text-[#0c0a09] font-medium shadow-xs"
                          : "text-[#4e4e4e]"
                      )}
                    >
                      Flash · 68ms
                    </button>
                  </div>

                  <span className="font-mono text-[11px] text-[#777169] tabular-nums">
                    {script.length} / 1,200 chars
                  </span>
                </div>

                {/* Live Acoustic Waveform */}
                <div className="hidden lg:block flex-1 max-w-[200px] mx-2">
                  <AcousticCanvas
                    active={isPlaying}
                    amplitude={amplitude}
                    mode="bars"
                    height={34}
                    barCount={28}
                  />
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1 text-[12.5px] text-[#4e4e4e] hover:text-[#0c0a09] transition-colors whitespace-nowrap"
                  >
                    Open in Studio
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handlePlayTTS()}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#000000] text-white text-[13.5px] font-normal hover:bg-[#292524] transition-all active:scale-[0.98] cursor-pointer shrink-0"
                  >
                    {isPlaying ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Play Speech
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VOICE AGENTS */}
          {activeTab === "agents" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5]">
              {/* Left: Agent Selector + Pulsing Harmonic Orb */}
              <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6 bg-[#faf9f8]/60">
                <div>
                  <span className="eyebrow-mono">Select Agent Blueprint</span>
                  <div className="mt-3 space-y-2">
                    {AGENT_DEMO_PROFILES.map((profile) => {
                      const active = profile.id === agentProfileId;
                      return (
                        <button
                          key={profile.id}
                          type="button"
                          onClick={() => {
                            handleStopAll();
                            setAgentProfileId(profile.id);
                            setCallActive(false);
                            setChatLog([]);
                          }}
                          className={cn(
                            "w-full text-left p-3 rounded-xl border transition-all cursor-pointer",
                            active
                              ? "border-[#0c0a09] bg-white shadow-xs"
                              : "border-[#e5e5e5] bg-white/70 hover:bg-white"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-medium text-[#0c0a09]">
                              {profile.name}
                            </span>
                            <span className="font-mono text-[10.5px] text-[#777169]">
                              {profile.domain}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Harmonic Orb + Start Demo Button */}
                <div className="rounded-2xl border border-[#e5e5e5] bg-white p-5 flex flex-col items-center text-center">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <AcousticCanvas
                      active={callActive && isPlaying}
                      amplitude={amplitude}
                      mode="orb"
                      height={128}
                      color="#0c0a09"
                      secondaryColor="#2563eb"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <PastelOrb
                        size={52}
                        gradient={
                          VOICE_PERSONAS.find((v) => v.id === currentAgent.voiceId)
                            ?.orbGradient
                        }
                        pulsing={callActive}
                      />
                    </div>
                  </div>
                  <p className="text-[12px] text-[#777169] mt-2 leading-relaxed max-w-[260px]">
                    Guardrail: {currentAgent.guardrail}
                  </p>
                  <button
                    type="button"
                    onClick={handleStartCall}
                    className={cn(
                      "mt-4 inline-flex items-center gap-2 h-10 px-5 rounded-full text-[13.5px] transition-all cursor-pointer",
                      callActive
                        ? "bg-[#dc2626] text-white hover:bg-[#b91c1c]"
                        : "bg-[#000000] text-white hover:bg-[#292524]"
                    )}
                  >
                    <PhoneCall className="w-3.5 h-3.5" strokeWidth={1.7} />
                    {callActive ? "End Demo Call" : "Start Live Demo Call"}
                  </button>
                </div>
              </div>

              {/* Right: Live Transcript + Latency & Tool Call Log */}
              <div className="lg:col-span-7 p-6 flex flex-col justify-between min-h-[380px]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e5e5e5]">
                    <span className="text-[13.5px] font-medium text-[#0c0a09]">
                      {currentAgent.name} — Session Stream
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#f5f3f1] font-mono text-[10.5px] text-[#292524]">
                        ASR ~41ms
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#eff6ff] font-mono text-[10.5px] text-[#1d4ed8]">
                        TTS ~64ms
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3 max-h-[250px] overflow-y-auto pr-1">
                    {chatLog.length === 0 ? (
                      <div className="py-14 text-center">
                        <p className="text-[14px] text-[#4e4e4e]">
                          Press <strong>Start Live Demo Call</strong> to hear a
                          voiced multi-turn agent interaction with live tool
                          execution traces.
                        </p>
                        <div className="mt-4 flex flex-wrap justify-center gap-2">
                          {currentAgent.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-1 rounded-md bg-[#f5f3f1] font-mono text-[11px] text-[#4e4e4e]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      chatLog.map((entry, idx) => (
                        <div
                          key={idx}
                          className={cn(
                            "rounded-xl px-3.5 py-2.5 text-[13.5px] leading-[1.55]",
                            entry.role === "user"
                              ? "bg-[#f5f3f1] text-[#0c0a09] ml-8"
                              : entry.role === "tool"
                              ? "bg-[#ecfdf5] border border-[#a7f3d0] text-[#065f46] font-mono text-[11.5px]"
                              : "bg-white border border-[#e5e5e5] text-[#0c0a09] mr-8"
                          )}
                        >
                          {entry.role !== "tool" && (
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="eyebrow-mono text-[10px]">
                                {entry.role === "user" ? "Caller" : "Deducia Agent"}
                              </span>
                              {entry.meta && (
                                <span className="font-mono text-[10px] text-[#777169]">
                                  {entry.meta}
                                </span>
                              )}
                            </div>
                          )}
                          <p>{entry.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <form
                  onSubmit={handleSendAgentReply}
                  className="mt-4 pt-3 border-t border-[#e5e5e5] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={agentInput}
                    onChange={(e) => setAgentInput(e.target.value)}
                    placeholder="Type a caller reply to test voiced agent turn..."
                    className="flex-1 h-10 rounded-full border border-[#e5e5e5] bg-[#faf9f8] px-4 text-[13.5px] text-[#0c0a09] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#0c0a09]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-full bg-[#000000] text-white inline-flex items-center gap-1.5 text-[13px] hover:bg-[#292524] cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" strokeWidth={1.6} />
                    Send
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: REALTIME STT */}
          {activeTab === "stt" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e5e5e5] pb-5">
                <div>
                  <span className="eyebrow-mono">Deducia Transcribe Live</span>
                  <h3 className="title-card mt-1">
                    Streaming diarization with word-level timestamps
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSttCount(1);
                    setSttRunning(true);
                  }}
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#000000] text-white text-[13px] cursor-pointer w-fit"
                >
                  <Mic className="w-3.5 h-3.5" strokeWidth={1.6} />
                  {sttRunning ? "Streaming Audio..." : "Replay Live Stream"}
                </button>
              </div>

              <div className="rounded-xl bg-[#faf9f8] border border-[#e5e5e5] p-5 min-h-[170px] space-y-3">
                {STT_STREAM_TOKENS.slice(0, sttCount).map((tok, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-[14.5px]"
                  >
                    <span className="font-mono text-[11px] text-[#777169] w-14 shrink-0 pt-1 tabular-nums">
                      {tok.t}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10.5px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-full shrink-0 mt-0.5",
                        tok.speaker === "Caller"
                          ? "bg-[#eff6ff] text-[#1d4ed8]"
                          : "bg-[#ecfdf5] text-[#047857]"
                      )}
                    >
                      {tok.speaker}
                    </span>
                    <span className="text-[#0c0a09]">{tok.word}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px] font-mono text-[#4e4e4e]">
                <div className="rounded-xl border border-[#e5e5e5] p-3.5 bg-white">
                  Endpointing Window: <strong className="text-[#0c0a09]">280ms</strong>
                </div>
                <div className="rounded-xl border border-[#e5e5e5] p-3.5 bg-white">
                  Median ASR Latency: <strong className="text-[#0c0a09]">42ms</strong>
                </div>
                <div className="rounded-xl border border-[#e5e5e5] p-3.5 bg-white">
                  Active Diarization: <strong className="text-[#047857]">Enabled</strong>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: VOICE CLONING */}
          {activeTab === "cloning" && (
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#e5e5e5]">
                <div>
                  <span className="eyebrow-mono">Consent-Verified Voice Profiles</span>
                  <h3 className="title-card mt-1">
                    Three-step acoustic profile enrollment
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-3 py-1 text-[11.5px] font-mono text-[#047857]">
                  <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.7} />
                  Owner Verification Required
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {[
                  {
                    step: 1 as const,
                    title: "01. Reference Audio",
                    desc: "Upload 30–90 seconds of clean dry speech in WAV/FLAC format.",
                    detail: "SNR check: 38.4 dB · Room reverb: Minimal",
                  },
                  {
                    step: 2 as const,
                    title: "02. Consent Captcha",
                    desc: "Voice owner reads a rotating cryptographic challenge phrase aloud.",
                    detail: "Speaker embedding match: Verified (0.98)",
                  },
                  {
                    step: 3 as const,
                    title: "03. Live Timbre Ready",
                    desc: "Use your scoped voice_id across TTS, Agents, and 30+ languages.",
                    detail: "Provenance watermark attached by default",
                  },
                ].map((item) => (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setCloningStep(item.step)}
                    className={cn(
                      "text-left p-5 rounded-2xl border transition-all cursor-pointer",
                      cloningStep === item.step
                        ? "border-[#0c0a09] bg-[#faf9f8]"
                        : "border-[#e5e5e5] bg-white hover:bg-[#faf9f8]"
                    )}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777169]">
                      {item.title}
                    </span>
                    <p className="text-[14px] text-[#0c0a09] mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                    <p className="font-mono text-[11px] text-[#2563eb] mt-4">
                      {item.detail}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-[#e5e5e5]">
                <p className="text-[13px] text-[#777169]">
                  Zero non-consensual voice synthesis. All custom profiles enforce
                  signed owner authorization.
                </p>
                <Link
                  href="/security"
                  className="text-[13px] font-medium text-[#0c0a09] inline-flex items-center gap-1 hover:underline"
                >
                  Read Consent Protocol
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          )}

          {/* TAB 5: MULTILINGUAL DUBBING */}
          {activeTab === "dubbing" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e5e5] pb-5">
                <div>
                  <span className="eyebrow-mono">Cross-Lingual Timbre Preservation</span>
                  <h3 className="title-card mt-1">
                    One speaker identity across global languages
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {DUBBING_SAMPLES.map((s) => (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => {
                        handleStopAll();
                        setDubLang(s.code);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] cursor-pointer transition-colors",
                        dubLang === s.code
                          ? "bg-[#0c0a09] text-white"
                          : "bg-[#f5f3f1] text-[#292524] hover:bg-[#ece8e4]"
                      )}
                    >
                      <Globe2 className="w-3 h-3" strokeWidth={1.6} />
                      {s.lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#e5e5e5] bg-[#faf9f8] p-5">
                  <span className="eyebrow-mono">Source Transcript · EN</span>
                  <p className="text-[15.5px] leading-[1.65] text-[#0c0a09] mt-3">
                    {DUBBING_SAMPLES[0].text}
                  </p>
                </div>
                {(() => {
                  const chosen =
                    DUBBING_SAMPLES.find((s) => s.code === dubLang) ||
                    DUBBING_SAMPLES[1];
                  return (
                    <div className="rounded-2xl border border-[#0c0a09]/20 bg-white p-5 flex flex-col justify-between gap-4">
                      <div>
                        <span className="eyebrow-mono text-[#1d4ed8]">
                          Output Track · {chosen.lang}
                        </span>
                        <p className="text-[15.5px] leading-[1.65] text-[#0c0a09] mt-3">
                          {chosen.text}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#e5e5e5]">
                        <span className="font-mono text-[11px] text-[#777169]">
                          Lip-sync timing drift: &lt; 18ms
                        </span>
                        <button
                          type="button"
                          onClick={() => handlePlayTTS(chosen.text, chosen.voiceId)}
                          className="inline-flex items-center gap-1.5 h-8 px-4 rounded-full bg-[#000000] text-white text-[12.5px] cursor-pointer"
                        >
                          {isPlaying ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                              Preview Track
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* TAB 6: SOUND & AUDIO FX */}
          {activeTab === "fx" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e5e5e5] pb-5">
                <div>
                  <span className="eyebrow-mono">Procedural Acoustic Synthesis</span>
                  <h3 className="title-card mt-1">
                    Synthesize UX chimes, transitions &amp; studio ambience
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handlePlayFx}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#000000] text-white text-[13.5px] cursor-pointer w-fit"
                >
                  {isPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      Stop Audio
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
                      Generate &amp; Play
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-[#e5e5e5] bg-[#faf9f8] p-5 flex items-center gap-4">
                <AudioWaveform className="w-5 h-5 text-[#2563eb] shrink-0" strokeWidth={1.6} />
                <div className="flex-1">
                  <AcousticCanvas
                    active={isPlaying}
                    amplitude={amplitude}
                    mode="wave"
                    height={56}
                    color="#0c0a09"
                    secondaryColor="#2563eb"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {FX_PRESETS.map((fx) => {
                  const active = selectedFx === fx.id;
                  return (
                    <button
                      key={fx.id}
                      type="button"
                      onClick={() => {
                        setSelectedFx(fx.id);
                        setIsPlaying(true);
                        audioEngine.playFxPreset(
                          fx.id,
                          (lvl) => setAmplitude(lvl),
                          () => {
                            setIsPlaying(false);
                            setAmplitude(0);
                          }
                        );
                      }}
                      className={cn(
                        "text-left p-3.5 rounded-xl border transition-all cursor-pointer",
                        active
                          ? "border-[#0c0a09] bg-white shadow-xs"
                          : "border-[#e5e5e5] bg-white hover:bg-[#faf9f8]"
                      )}
                    >
                      <Waves className="w-4 h-4 text-[#777169] mb-2" strokeWidth={1.5} />
                      <span className="block text-[13px] font-medium text-[#0c0a09] leading-snug">
                        {fx.label}
                      </span>
                      <span className="block font-mono text-[10.5px] text-[#777169] mt-1">
                        {fx.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </GridSection>
  );
}
