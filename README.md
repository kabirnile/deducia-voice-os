# Deducia — AI Voice OS & Autonomous Agentic Infrastructure

Production Next.js web application for **Deducia, Inc.** (`https://deducia.com`), built as an editorial, architectural-grid platform for real-time speech synthesis, autonomous voice agents, and low-latency streaming audio APIs.

## Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict mode)
- **Styling:** Tailwind CSS v4 + semantic design tokens (`src/app/globals.css`)
- **Typography:** DM Sans Light (display), Inter (UI & editorial), Geist Mono (code & telemetry)
- **Motion:** Framer Motion (GPU-composited reveals respecting `prefers-reduced-motion`)
- **Icons:** Lucide React (`strokeWidth={1.5}`)
- **Audio Engine:** Zero-dependency browser Web Speech API + Web Audio API harmonic fallback + Retina Canvas 2D waveform visualizer (`src/lib/audioEngine.ts`)

## Key Routes

- `/` — Flagship 13-band editorial showcase with live tabbed Voice OS & Agent playground
- `/dashboard` — Interactive Voice OS Studio Dashboard (Telemetry, Speech Studio, Agent Builder, API Keys, Billing)
- `/voice-os`, `/agents`, `/developers` — Dedicated product & protocol architecture pages
- `/docs` — Interactive API documentation portal (WebSockets, Agents, Realtime ASR, Webhooks)
- `/pricing` — Transparent pay-as-you-go tiers, usage estimator calculator, and FAQ
- `/research`, `/about`, `/contact`, `/status` — Engineering dispatches, thesis, inquiry form, and edge status
- `/terms`, `/privacy`, `/security` — Legal terms, privacy policy (DPDP / GDPR / CCPA ready), and Trust Center
- `/login`, `/signup` — Clean onboarding routes into `/dashboard`

## Brand Asset Pipeline

Regenerate transparent logo marks, monochrome silhouettes, favicons, and the OpenGraph card from `public/brand/deducia-logo-source.jpg`:

```bash
npm run process:brand
```

## Development & Production

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deployment (Vercel)

- **Framework Preset:** Next.js
- **Root Directory:** `./`
- **Environment Variables Required:** None (zero external API keys required for build or interactive sandbox runtime)

## Contact

- Web: https://deducia.com
- Email: kabirnile@gmail.com
