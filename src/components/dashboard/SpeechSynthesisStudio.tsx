"use client";

import React, { useState, useEffect } from "react";
import { Play, Square, Download } from "lucide-react";
import { PastelOrb } from "@/components/ui/PastelOrb";
import { AcousticCanvas } from "@/components/ui/AcousticCanvas";
import { audioEngine } from "@/lib/audioEngine";
import { VOICE_PERSONAS, PROSODY_TAGS, LANGUAGES } from "@/lib/content";
import { cn, stripProsodyTags } from "@/lib/utils";

export function SpeechSynthesisStudio() {
  const [text, setText] = useState(
    "[calmly] This is the Deducia Voice OS Speech Studio. [warm pause] Adjust stability, expressiveness, and pacing on the right — then press Generate & Play to audition real-time prosody control directly in your browser."
  );
  const [voiceId, setVoiceId] = useState(VOICE_PERSONAS[0].id);
  const [genderFilter, setGenderFilter] = useState<"all" | "female" | "male">(
    "all"
  );
  const [model, setModel] = useState<"flash" | "neural">("neural");
  const [lang, setLang] = useState("en-US");
  const [stability, setStability] = useState(72);
  const [similarity, setSimilarity] = useState(80);
  const [styleExag, setStyleExag] = useState(55);
  const [speed, setSpeed] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [amp, setAmp] = useState(0);

  useEffect(() => {
    return () => audioEngine.stop();
  }, []);

  const filteredVoices = VOICE_PERSONAS.filter(
    (v) => genderFilter === "all" || v.gender === genderFilter
  );

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
      setAmp(0);
      return;
    }
    audioEngine.speak(
      text,
      voiceId,
      {
        speed,
        expressiveness: styleExag / 100,
        lang,
      },
      {
        onStart: () => setIsPlaying(true),
        onAmplitude: (lvl) => setAmp(lvl),
        onEnd: () => {
          setIsPlaying(false);
          setAmp(0);
        },
      }
    );
  };

  const handleExportScript = () => {
    const clean = stripProsodyTags(text);
    const payload = [
      `Deducia Voice OS — Studio Synthesis Manifest`,
      `Voice: ${voiceId} | Model: ${model === "flash" ? "deducia-flash-2.0" : "deducia-neural-core"}`,
      `Params: stability=${stability}%, similarity=${similarity}%, style=${styleExag}%, speed=${speed.toFixed(2)}x`,
      `Language: ${lang}`,
      `---`,
      `Raw Directed Script:\n${text}`,
      `---`,
      `Plain Spoken Output:\n${clean}`,
    ].join("\n");
    const blob = new Blob([payload], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deducia-script-${voiceId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Main Script Editor */}
      <div className="xl:col-span-8 rounded-2xl border border-[#e5e5e5] bg-white overflow-hidden flex flex-col">
        <div className="px-5 py-4 border-b border-[#e5e5e5] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="eyebrow-mono mr-1">Insert Tag</span>
            {PROSODY_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setText((prev) => `${prev.trimEnd()} [${tag}] `)}
                className="px-2 py-0.5 rounded-md bg-[#f3efff] border border-[#ddd6fe] text-[#5b21b6] font-mono text-[11px] hover:bg-[#e8e1ff] cursor-pointer"
              >
                [{tag}]
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-[#777169] tabular-nums">
            {text.length} / 2,500
          </span>
        </div>

        <textarea
          aria-label="Studio speech script"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2500}
          className="flex-1 min-h-[260px] p-6 text-[16px] leading-[1.7] text-[#0c0a09] focus:outline-none resize-none"
        />

        {/* Waveform + Playback Footer */}
        <div className="px-5 py-4 border-t border-[#e5e5e5] bg-[#faf9f8] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex-1 max-w-[320px]">
            <AcousticCanvas
              active={isPlaying}
              amplitude={amp}
              mode="bars"
              height={36}
              barCount={34}
            />
          </div>
          <div className="flex items-center gap-2.5 justify-end">
            <button
              type="button"
              onClick={handleExportScript}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[#e5e5e5] bg-white text-[13px] text-[#292524] hover:bg-[#f5f3f1] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.6} />
              Export Manifest
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#000000] text-white text-[13.5px] hover:bg-[#292524] cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop Playback
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Generate &amp; Play
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Settings Rail */}
      <div className="xl:col-span-4 rounded-2xl border border-[#e5e5e5] bg-white p-5 space-y-6">
        {/* Voice Library Filter */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="eyebrow-mono">Voice Library</span>
            <div className="inline-flex rounded-full bg-[#f5f3f1] p-0.5 text-[11px]">
              {(["all", "female", "male"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenderFilter(g)}
                  className={cn(
                    "px-2.5 py-1 rounded-full capitalize cursor-pointer",
                    genderFilter === g
                      ? "bg-white text-[#0c0a09] font-medium shadow-xs"
                      : "text-[#777169]"
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
            {filteredVoices.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVoiceId(v.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer",
                  voiceId === v.id
                    ? "border-[#0c0a09] bg-[#faf9f8]"
                    : "border-[#e5e5e5] hover:bg-[#faf9f8]"
                )}
              >
                <PastelOrb size={32} gradient={v.orbGradient} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-medium text-[#0c0a09]">
                      {v.name}
                    </span>
                    <span className="font-mono text-[10.5px] text-[#777169]">
                      {v.latencyLabel}
                    </span>
                  </div>
                  <span className="block text-[11.5px] text-[#777169] truncate">
                    {v.style} · {v.accent}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Model & Language */}
        <div className="grid grid-cols-1 gap-3 pt-4 border-t border-[#e5e5e5]">
          <div>
            <label
              htmlFor="studio-model"
              className="block eyebrow-mono mb-1.5"
            >
              Synthesis Model
            </label>
            <select
              id="studio-model"
              value={model}
              onChange={(e) => setModel(e.target.value as "flash" | "neural")}
              className="w-full h-9 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3 text-[13px] text-[#0c0a09]"
            >
              <option value="neural">Deducia Neural Core (Expressive)</option>
              <option value="flash">Deducia Flash 2.0 (~68ms TTFA)</option>
            </select>
          </div>
          <div>
            <label htmlFor="studio-lang" className="block eyebrow-mono mb-1.5">
              Output Language
            </label>
            <select
              id="studio-lang"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="w-full h-9 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3 text-[13px] text-[#0c0a09]"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Acoustic Sliders */}
        <div className="space-y-4 pt-4 border-t border-[#e5e5e5]">
          {[
            { label: "Stability", val: stability, set: setStability, suffix: "%", min: 0, max: 100, step: 1 },
            { label: "Similarity Boost", val: similarity, set: setSimilarity, suffix: "%", min: 0, max: 100, step: 1 },
            { label: "Style Exaggeration", val: styleExag, set: setStyleExag, suffix: "%", min: 0, max: 100, step: 1 },
            { label: "Speed", val: speed, set: setSpeed, suffix: "x", min: 0.7, max: 1.3, step: 0.05 },
          ].map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-[12.5px] mb-1.5">
                <span className="text-[#292524]">{s.label}</span>
                <span className="font-mono text-[#777169] tabular-nums">
                  {s.suffix === "x" ? s.val.toFixed(2) : s.val}
                  {s.suffix}
                </span>
              </div>
              <input
                type="range"
                aria-label={s.label}
                className="deducia-slider w-full"
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.val}
                onChange={(e) => s.set(Number(e.target.value))}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
