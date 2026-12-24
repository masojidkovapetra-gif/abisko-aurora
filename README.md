# Abisko Aurora

A minimalist, mobile-first Progressive Web App (PWA) built with **React + Vite + TypeScript + Tailwind CSS** and **Cloudflare Pages Functions** for visitors seeing the Northern Lights in Abisko, Sweden (`68.35° N, 18.83° E`).

## Features
- **Now (3-Second Verdict):** Living Arctic sky hero, plain-English **Go / Wait** verdict, look-direction compass (Lake Torneträsk & Lapporten), MET Norway Low / Mid / High cloud check, local `suncalc` Moon phase, expandable NOAA SWPC telemetry + local webcam links, and a built-in **Demo Mode** switcher.
- **Spots:** 8 easy, walkable viewpoints & local knolls around Abisko Turiststation and Abisko Östra with filter pills, condition-aware **Best Pick Right Now**, offline vector map, and 4 quick safety rules.
- **Photo Guide:** Picture-driven 4-step guide with Golden Rules tiles, illustrated **iPhone / Android / DSLR** screen tap diagrams, **Blurry vs. Sharp** comparison pictures, 4 tappable sky speed cards, checklist, and Arctic battery tips.
- **Sky Guide:** **Tonight** 68.35° N darkness bar & constellations, draggable **Human Eye vs. Camera Sensor** comparison, and **Blue Hole** rain-shadow visual explainer.
- **Red Night Mode & Offline PWA:** Instant dim-red monochrome mode to protect night vision + `manifest.webmanifest` and offline-first `sw.js`.

## Live Data (Cloudflare Pages Functions)
- `GET /api/weather` (`functions/api/weather.ts`) — MET Norway Locationforecast 2.0 (`lat=68.355&lon=18.784`) with compliant `User-Agent`, 15-minute Cloudflare Edge cache, and safe fallback.
- `GET /api/aurora` (`functions/api/aurora.ts`) — NOAA SWPC live RTSW solar wind (`Bz`, `Bt`, `speed`, `density`) & planetary `Kp`, 5-minute Cloudflare Edge cache, and safe fallback.

## Deploy to Cloudflare Pages (from GitHub)
1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select this GitHub repository (`abisko-aurora`).
3. Use these build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy** — Cloudflare automatically builds the React PWA and deploys `functions/api/*` on a live `https://abisko-aurora.pages.dev` URL, auto-updating on every push to `main`.

## Local Development
```bash
npm install
npm run dev       # React frontend (Vite)
npm run build     # Type-check & production build to dist/
```
