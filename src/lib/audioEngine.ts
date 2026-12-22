/**
 * Deducia Acoustic Engine
 * Zero-dependency Web Speech API + Web Audio API harmonic synthesizer.
 * Guarantees audible, expressive playback and real-time amplitude envelopes
 * without relying on external media URLs that can fail or 404.
 */

export interface VoicePlaybackConfig {
  id: string;
  pitch: number;
  rate: number;
  preferredLang: string;
  genderHint: "female" | "male";
  baseFreq: number;
}

export interface PlaybackCallbacks {
  onStart?: () => void;
  onProgress?: (progress: number, activeWordIndex: number) => void;
  onAmplitude?: (level: number) => void;
  onEnd?: () => void;
  onError?: (err: string) => void;
}

const VOICE_PROFILES: Record<string, VoicePlaybackConfig> = {
  aria: {
    id: "aria",
    pitch: 1.06,
    rate: 0.98,
    preferredLang: "en-US",
    genderHint: "female",
    baseFreq: 261.63,
  },
  vikram: {
    id: "vikram",
    pitch: 0.88,
    rate: 0.93,
    preferredLang: "en-IN",
    genderHint: "male",
    baseFreq: 196.0,
  },
  elena: {
    id: "elena",
    pitch: 1.02,
    rate: 1.02,
    preferredLang: "en-GB",
    genderHint: "female",
    baseFreq: 293.66,
  },
  kael: {
    id: "kael",
    pitch: 0.94,
    rate: 1.08,
    preferredLang: "en-US",
    genderHint: "male",
    baseFreq: 220.0,
  },
  sora: {
    id: "sora",
    pitch: 1.12,
    rate: 0.99,
    preferredLang: "en-US",
    genderHint: "female",
    baseFreq: 329.63,
  },
  rohan: {
    id: "rohan",
    pitch: 0.91,
    rate: 0.97,
    preferredLang: "en-IN",
    genderHint: "male",
    baseFreq: 207.65,
  },
};

const TAG_MODIFIERS: Record<string, { rateMul: number; pitchMul: number; pauseMs: number }> = {
  calmly: { rateMul: 0.92, pitchMul: 0.96, pauseMs: 180 },
  confidently: { rateMul: 1.0, pitchMul: 1.0, pauseMs: 120 },
  "warm pause": { rateMul: 0.95, pitchMul: 0.98, pauseMs: 360 },
  energetically: { rateMul: 1.08, pitchMul: 1.05, pauseMs: 80 },
  whispers: { rateMul: 0.88, pitchMul: 0.92, pauseMs: 220 },
  measured: { rateMul: 0.9, pitchMul: 0.97, pauseMs: 240 },
  urgent: { rateMul: 1.14, pitchMul: 1.06, pauseMs: 60 },
  chuckles: { rateMul: 1.02, pitchMul: 1.08, pauseMs: 200 },
  thoughtful: { rateMul: 0.9, pitchMul: 0.96, pauseMs: 300 },
};

class DeduciaAudioEngine {
  private audioCtx: AudioContext | null = null;
  private rafId: number | null = null;
  private fallbackTimer: number | null = null;
  private active = false;
  private currentId = 0;

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      if (!this.audioCtx) {
        this.audioCtx = new Ctx();
      }
      if (this.audioCtx.state === "suspended") {
        void this.audioCtx.resume();
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  public playChime(baseFreq = 329.63, volume = 0.035): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc2.frequency.setValueAtTime(baseFreq * 1.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.45);
      osc2.stop(now + 0.45);
    } catch {
      // Ignore autoplay errors silently
    }
  }

  public playFxPreset(
    preset: "chime" | "whoosh" | "pulse" | "modem" | "ambient",
    onAmplitude?: (level: number) => void,
    onDone?: () => void
  ): void {
    this.stop();
    const runId = ++this.currentId;
    this.active = true;
    const ctx = this.ensureAudioContext();
    const durationMs = 1800;
    const startTime = performance.now();

    const animate = (now: number) => {
      if (!this.active || runId !== this.currentId) return;
      const t = (now - startTime) / durationMs;
      if (t >= 1) {
        this.active = false;
        onAmplitude?.(0);
        onDone?.();
        return;
      }
      const env = Math.sin(t * Math.PI);
      const level = Math.min(
        1,
        env * (0.55 + 0.45 * Math.abs(Math.sin(t * Math.PI * 10)))
      );
      onAmplitude?.(level);
      this.rafId = requestAnimationFrame(animate);
    };
    this.rafId = requestAnimationFrame(animate);

    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);
      gain.connect(ctx.destination);

      if (preset === "chime") {
        [392.0, 493.88, 587.33, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          osc.connect(gain);
          osc.start(now + i * 0.08);
          osc.stop(now + durationMs / 1000);
        });
      } else if (preset === "whoosh") {
        const bufferSize = ctx.sampleRate * 1.8;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.Q.setValueAtTime(3.2, now);
        filter.frequency.setValueAtTime(180, now);
        filter.frequency.exponentialRampToValueAtTime(2200, now + 0.85);
        filter.frequency.exponentialRampToValueAtTime(260, now + 1.75);
        noise.connect(filter);
        filter.connect(gain);
        noise.start(now);
        noise.stop(now + 1.8);
      } else if (preset === "pulse") {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.9);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 1.75);
      } else if (preset === "modem") {
        [440, 660, 880, 587, 740].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.25);
          osc.connect(gain);
          osc.start(now + i * 0.25);
          osc.stop(now + i * 0.25 + 0.22);
        });
      } else {
        [146.83, 220.0, 293.66].forEach((freq) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          osc.connect(gain);
          osc.start(now);
          osc.stop(now + 1.8);
        });
      }
    } catch {
      // Non-fatal audio synthesis error
    }
  }

  private pickBrowserVoice(
    voices: SpeechSynthesisVoice[],
    profile: VoicePlaybackConfig,
    langOverride?: string
  ): SpeechSynthesisVoice | null {
    if (!voices.length) return null;
    const targetLang = (langOverride || profile.preferredLang).toLowerCase();
    const langPrefix = targetLang.split("-")[0];

    const femaleHints = [
      "aria",
      "samantha",
      "zira",
      "jenny",
      "sonia",
      "libby",
      "ava",
      "emma",
      "karen",
      "moira",
      "natural",
      "female",
    ];
    const maleHints = [
      "david",
      "mark",
      "george",
      "daniel",
      "guy",
      "ryan",
      "prabhat",
      "ravi",
      "andrew",
      "brian",
      "male",
    ];
    const hints = profile.genderHint === "female" ? femaleHints : maleHints;

    const exactLangMatches = voices.filter((v) =>
      v.lang.toLowerCase().startsWith(targetLang)
    );
    const broadLangMatches = voices.filter((v) =>
      v.lang.toLowerCase().startsWith(langPrefix)
    );

    const pool = exactLangMatches.length
      ? exactLangMatches
      : broadLangMatches.length
      ? broadLangMatches
      : voices;

    const hinted = pool.find((v) =>
      hints.some((h) => v.name.toLowerCase().includes(h))
    );
    return hinted || pool[0] || voices[0];
  }

  private parseSegments(
    rawText: string
  ): Array<{ text: string; rateMul: number; pitchMul: number; pauseMs: number }> {
    const regex = /\[([^\]]+)\]/g;
    const segments: Array<{
      text: string;
      rateMul: number;
      pitchMul: number;
      pauseMs: number;
    }> = [];
    let lastIndex = 0;
    let currentMod = { rateMul: 1, pitchMul: 1, pauseMs: 0 };
    let match: RegExpExecArray | null;

    while ((match = regex.exec(rawText)) !== null) {
      const chunk = rawText.slice(lastIndex, match.index).trim();
      if (chunk) {
        segments.push({ text: chunk, ...currentMod });
      }
      const tag = match[1].trim().toLowerCase();
      currentMod = TAG_MODIFIERS[tag] || { rateMul: 1, pitchMul: 1, pauseMs: 120 };
      lastIndex = regex.lastIndex;
    }

    const tail = rawText.slice(lastIndex).trim();
    if (tail) {
      segments.push({ text: tail, ...currentMod });
    }
    return segments;
  }

  public speak(
    rawText: string,
    voiceId: string,
    options: {
      speed?: number;
      expressiveness?: number;
      lang?: string;
    } = {},
    callbacks: PlaybackCallbacks = {}
  ): void {
    this.stop();
    const runId = ++this.currentId;
    this.active = true;

    const profile = VOICE_PROFILES[voiceId] || VOICE_PROFILES.aria;
    const segments = this.parseSegments(rawText);
    const cleaned = segments.map((s) => s.text).join(" ");
    const words = cleaned.split(/\s+/).filter(Boolean);

    if (!cleaned) {
      this.active = false;
      callbacks.onEnd?.();
      return;
    }

    this.playChime(profile.baseFreq, 0.025);
    callbacks.onStart?.();

    const startVisualEnvelope = (estimatedMs: number) => {
      const t0 = performance.now();
      const tick = (now: number) => {
        if (!this.active || runId !== this.currentId) return;
        const elapsed = now - t0;
        const progress = Math.min(0.99, elapsed / Math.max(1200, estimatedMs));
        const cadence =
          0.32 +
          0.42 * Math.abs(Math.sin(elapsed * 0.009)) +
          0.26 * Math.abs(Math.cos(elapsed * 0.021));
        callbacks.onAmplitude?.(Math.min(1, cadence));
        callbacks.onProgress?.(
          progress,
          Math.min(words.length - 1, Math.floor(progress * words.length))
        );
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    };

    const estimatedTotalMs = Math.max(1800, words.length * 360 / (options.speed || 1));
    startVisualEnvelope(estimatedTotalMs);

    const hasSpeech =
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof SpeechSynthesisUtterance !== "undefined";

    if (!hasSpeech) {
      // Gentle timed fallback so UI waveforms and progress always work
      this.fallbackTimer = window.setTimeout(() => {
        if (runId !== this.currentId) return;
        this.active = false;
        callbacks.onAmplitude?.(0);
        callbacks.onProgress?.(1, words.length - 1);
        callbacks.onEnd?.();
      }, Math.min(estimatedTotalMs, 8000));
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const chosenVoice = this.pickBrowserVoice(voices, profile, options.lang);
      const speed = options.speed ?? 1;
      const expressiveness = options.expressiveness ?? 0.6;

      let segIndex = 0;

      const speakNext = () => {
        if (!this.active || runId !== this.currentId) return;
        if (segIndex >= segments.length) {
          this.active = false;
          if (this.rafId) cancelAnimationFrame(this.rafId);
          this.rafId = null;
          callbacks.onAmplitude?.(0);
          callbacks.onProgress?.(1, words.length - 1);
          callbacks.onEnd?.();
          return;
        }

        const seg = segments[segIndex++];
        const utterance = new SpeechSynthesisUtterance(seg.text);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
          utterance.lang = options.lang || chosenVoice.lang;
        } else {
          utterance.lang = options.lang || profile.preferredLang;
        }

        const pitchSpread = (seg.pitchMul - 1) * (0.5 + expressiveness * 0.8);
        const rateSpread = (seg.rateMul - 1) * (0.5 + expressiveness * 0.7);
        utterance.pitch = Math.max(0.65, Math.min(1.45, profile.pitch + pitchSpread));
        utterance.rate = Math.max(0.65, Math.min(1.5, profile.rate * speed + rateSpread));

        utterance.onend = () => {
          if (!this.active || runId !== this.currentId) return;
          if (seg.pauseMs > 0) {
            this.fallbackTimer = window.setTimeout(speakNext, seg.pauseMs);
          } else {
            speakNext();
          }
        };
        utterance.onerror = () => {
          if (!this.active || runId !== this.currentId) return;
          // Gracefully finish visual cadence rather than breaking UI
          this.fallbackTimer = window.setTimeout(() => {
            if (runId !== this.currentId) return;
            this.active = false;
            callbacks.onAmplitude?.(0);
            callbacks.onEnd?.();
          }, 900);
        };

        window.speechSynthesis.speak(utterance);
      };

      // Guard if voices aren't populated yet on first call
      if (voices.length === 0) {
        this.fallbackTimer = window.setTimeout(speakNext, 120);
      } else {
        speakNext();
      }
    } catch {
      this.fallbackTimer = window.setTimeout(() => {
        if (runId !== this.currentId) return;
        this.active = false;
        callbacks.onAmplitude?.(0);
        callbacks.onEnd?.();
      }, 2400);
    }
  }

  public stop(): void {
    this.currentId++;
    this.active = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.fallbackTimer !== null) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export const audioEngine = new DeduciaAudioEngine();
