"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface AcousticCanvasProps {
  active?: boolean;
  amplitude?: number;
  mode?: "bars" | "wave" | "orb";
  color?: string;
  secondaryColor?: string;
  height?: number;
  barCount?: number;
  className?: string;
}

/**
 * Retina-sharp 60fps Canvas 2D acoustic waveform and harmonic orb visualizer.
 * Respects prefers-reduced-motion and pauses seamlessly on unmount.
 */
export function AcousticCanvas({
  active = false,
  amplitude = 0,
  mode = "bars",
  color = "#0c0a09",
  secondaryColor = "#2563eb",
  height = 44,
  barCount = 36,
  className,
}: AcousticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ active, amplitude });

  useEffect(() => {
    stateRef.current = { active, amplitude };
  }, [active, amplitude]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let phase = 0;
    let smoothedAmp = 0.08;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    const draw = () => {
      const { w, h } = resize();
      const { active: isPlaying, amplitude: targetAmp } = stateRef.current;
      const desired = isPlaying ? Math.max(0.28, targetAmp) : 0.08;
      smoothedAmp += (desired - smoothedAmp) * 0.14;

      ctx.clearRect(0, 0, w, h);

      if (mode === "bars") {
        const gap = 3;
        const totalBars = Math.min(barCount, Math.max(12, Math.floor(w / 6)));
        const barW = Math.max(2, (w - gap * (totalBars - 1)) / totalBars);
        const midY = h / 2;

        for (let i = 0; i < totalBars; i++) {
          const norm = i / (totalBars - 1);
          const env = Math.sin(norm * Math.PI);
          const osc1 = Math.sin(phase * 1.9 + i * 0.48);
          const osc2 = Math.cos(phase * 1.15 - i * 0.31);
          const energy = isPlaying
            ? Math.abs(osc1 * 0.62 + osc2 * 0.38) * smoothedAmp
            : (0.28 + 0.18 * Math.sin(phase * 0.65 + i * 0.35)) * 0.55;

          const barH = Math.max(
            3,
            Math.min(h - 4, 3 + env * energy * (h - 6) * 1.45)
          );
          const x = i * (barW + gap);
          const y = midY - barH / 2;

          ctx.fillStyle = isPlaying
            ? i % 3 === 0
              ? secondaryColor
              : color
            : "rgba(12, 10, 9, 0.22)";
          ctx.beginPath();
          const r = Math.min(barW / 2, barH / 2);
          if (typeof ctx.roundRect === "function") {
            ctx.roundRect(x, y, barW, barH, r);
          } else {
            ctx.rect(x, y, barW, barH);
          }
          ctx.fill();
        }
      } else if (mode === "wave") {
        const midY = h / 2;
        const waves = [
          { freq: 0.022, speed: 1.4, amp: 0.72, alpha: 0.85, stroke: color, lw: 1.75 },
          { freq: 0.036, speed: -1.1, amp: 0.46, alpha: 0.55, stroke: secondaryColor, lw: 1.35 },
          { freq: 0.015, speed: 0.8, amp: 0.34, alpha: 0.25, stroke: secondaryColor, lw: 1.1 },
        ];

        waves.forEach((wv) => {
          ctx.beginPath();
          ctx.strokeStyle = wv.stroke;
          ctx.globalAlpha = isPlaying ? wv.alpha : wv.alpha * 0.45;
          ctx.lineWidth = wv.lw;
          for (let x = 0; x <= w; x += 2) {
            const norm = x / w;
            const env = Math.sin(norm * Math.PI);
            const y =
              midY +
              Math.sin(x * wv.freq + phase * wv.speed) *
                env *
                smoothedAmp *
                (h * 0.46) *
                wv.amp;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      } else {
        // Harmonic acoustic orb rings
        const cx = w / 2;
        const cy = h / 2;
        const baseR = Math.min(w, h) * 0.31;

        for (let ring = 0; ring < 3; ring++) {
          ctx.beginPath();
          const pts = 96;
          for (let i = 0; i <= pts; i++) {
            const theta = (i / pts) * Math.PI * 2;
            const harmonic =
              Math.sin(theta * (3 + ring) + phase * (1.2 + ring * 0.35)) *
                (isPlaying ? 9 : 2.5) *
                smoothedAmp +
              Math.cos(theta * 5 - phase * 0.9) *
                (isPlaying ? 5 : 1.5) *
                smoothedAmp;
            const r = baseR + ring * 10 + harmonic;
            const x = cx + Math.cos(theta) * r;
            const y = cy + Math.sin(theta) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle = ring === 1 ? secondaryColor : color;
          ctx.globalAlpha = isPlaying ? 0.55 - ring * 0.14 : 0.24 - ring * 0.06;
          ctx.lineWidth = ring === 0 ? 1.6 : 1.1;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        phase += isPlaying ? 0.13 : 0.035;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mode, color, secondaryColor, barCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block w-full", className)}
      style={{ height }}
    />
  );
}
