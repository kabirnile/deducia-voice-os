# Deducia — Infrastructure for Software, SaaS, AI Agents & Digital Products

Official web platform for **Deducia, Inc.** (`https://deducia.com`), crafted in pure black dark glassmorphism with sweeping luxury cursive typography, ultra-white winged branding, verified clean cinema reels, and a live Gemini-powered **Deducia AI** popup.

## Products

- **DED Studio:** https://dedstudio.deducia.com ([Microsoft Store](https://apps.microsoft.com/detail/9P8V09H9G2SJ))
- **Deducia AI:** [Microsoft Store](https://apps.microsoft.com/detail/9mvzzmk8xm7m)
- **Agent DED:** Autonomous Windows Agent (`27103DeduciaInc.AgentDED` — launching via https://app.deducia.com)
- **Deducia Cloud Workspace:** https://app.deducia.com

## Architecture

- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **Visual System:** Pure `#000000` canvas, Apple-level frosted dark glassmorphism, `1px` crisp white hairlines
- **Typography:** Dancing Script (hero/display), Cormorant Garamond Italic (global cursive UI & prose), IBM Plex Mono (strictly inside code syntax blocks)
- **Media Library:** Verified clean CDN manifest (`src/lib/mediaManifest.ts`) — zero raw binaries committed to Git, strict clean-content filtering, zero duplicates
- **Live AI Mode:** Server-side `/api/ai-chat` route using `GEMINI_API_KEY` (`x-goog-api-key` header) with voice input, read-aloud toggle, typewriter reveal, and mobile `100dvh` safe-area glass sheet

## Environment Variables (Vercel)

Set in **Vercel Project Settings → Environment Variables**:

```
GEMINI_API_KEY=your_google_gemini_api_key_here
```

## Contact

- Web: https://deducia.com
- Email: kabirnile@gmail.com
