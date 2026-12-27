# AGENTS.md

## Overview
Marketing/community site for Eyelady Skateboards (eyelady.net). Pages: home (hero video + rider grid), embedded Google My Maps of NWA skate spots, videos, and "AiL8d3" — a chat page backed by a Gemini API route that is grounded on a local KML file of skate spots near the user's geolocation.

## Tech stack
- Next.js `^16.1.1` (App Router, `output: 'standalone'`), React `19.2.1`, TypeScript `^5` (`strict`)
- Tailwind CSS `^4` via `@tailwindcss/postcss` (`app/globals.css`, no tailwind config file)
- `@google/genai ^3.12.0` (Gemini), `xml2js ^0.6.2` (KML parsing)
- ESLint 9 flat config (`eslint.config.mjs`: `eslint-config-next` core-web-vitals + typescript; note config pkg is pinned `16.0.8`)
- Node 22+ (`engines` in package.json; Dockerfile uses `node:22-alpine`, required by `@google/genai`). npm (`package-lock.json`). `flake.nix` is an unused "hello" stub.

## Directory layout
- `app/` — routes: `page.tsx` (home), `map/`, `video/`, `ail8d3/` (chat UI, client), `testGeo/` (geolocation debug page), `api/gemini/route.ts` (POST), `layout.tsx`, `globals.css`
- `components/` — `Navbar`, `frontPageVideo`, `eyeladyText`, `spinningCube`, `spinningSphere`, `igViewer` (marked DEPRECATED, unused)
- `lib/` — `geo.ts` (`distanceKm`, haversine), `parseKml.ts` (`loadNwaSpots`, `MapLocation` type), `season.ts` (seasonal theme schedule)
- `data/nwa_spots.kml` — spot data read at request time from `process.cwd()/data`
- `public/` — rider photos, SVG icons, `ps2.png` background
- `.github/workflows/deploy.yml` — Heroku deploy

## Commands
| Task | Command | Status |
|---|---|---|
| Install | `npm install` locally; Dockerfile uses `npm ci` with the lockfile | |
| Dev | `npm run dev` | exists |
| Build | `npm run build` | exists |
| Start (prod) | `npm start` (see gotcha re: standalone) | exists |
| Lint | `npm run lint` (runs bare `eslint`) | exists; **currently fails, 9 errors** |
| Typecheck | `npx tsc --noEmit` (no npm script) | passes |
There is no test runner/script.

## Conventions observed
- Import via `@/` alias (maps to repo root), e.g. `@/components/Navbar`, `@/lib/geo`.
- Server components by default; `"use client"` only where hooks/browser APIs are needed (Navbar, ail8d3, video, testGeo, spinning shapes). Quote style for the directive varies.
- Components: default exports, filenames mostly camelCase (`frontPageVideo.tsx`) with `Navbar.tsx` as PascalCase exception. Props typed with inline `type XProps`.
- Styling: Tailwind utility classes inline; recurring look is `font-mono text-xs tracking-widest uppercase`, `rounded-sm`, blue/red 500 at low opacity borders, section labels like `// Riders`.
- Static data is hoisted as constants at module top (`TEAM` in `app/page.tsx`, `NAV_LINKS` in Navbar).
- API route returns `NextResponse.json`; errors → status 500 `{ error }`.
- Mixed semicolon/quote style; no Prettier config. Match the surrounding file.

## Env vars / secrets (names only)
- `GEMINI_API_KEY` — read in `app/api/gemini/route.ts` at module load (non-null asserted; missing key is not validated). Set locally in an untracked `.env*` (gitignored via `.env*`).
- `HEROKU_API_KEY` — GitHub Actions secret used by the deploy workflow.

## Deployment
- Push to `main` triggers `.github/workflows/deploy.yml`: builds Docker image with buildx, pushes to `registry.heroku.com/eyelady/web`, sets stack to container, releases `web`. Workflow forces Docker v2 manifests (`--provenance=false --sbom=false`, `oci-mediatypes=false`) because Heroku rejects OCI indexes — keep these flags.
- Dockerfile: multi-stage; runner copies `.next/standalone`, `public`, `.next/static` and runs `node server.js` (port 3000 exposed).
- Heroku app name: `eyelady`. Ensure `GEMINI_API_KEY` is set as a Heroku config var (not verifiable from the repo).

## Gotchas
- `npm run lint` fails on existing code: `react/jsx-no-comment-textnodes` (the `// Label` text in JSX in `app/page.tsx`, `app/map/page.tsx`, `app/video/page.tsx`) and `no-explicit-any` (`lib/parseKml.ts`, `app/api/gemini/route.ts`, `app/ail8d3/page.tsx`). Don't assume a lint failure is from your change; compare against this baseline.
- `output: 'standalone'` means `next start` is not the intended prod entry; the container runs `node server.js`.
- Docker build runs `npm ci`; keep `package-lock.json` in sync with `package.json`.
- `data/nwa_spots.kml` is read via `process.cwd()` — it must be present in the runtime image. The Dockerfile's runner stage copies only standalone output, `public` and static assets, so verify `data/` is traced/available if the AiL8d3 route misbehaves in production.
- `lib/parseKml.ts` assumes `kml.Document[0].Folder[0]` (only the first folder) and every Placemark has a `Point`; it also `console.log`s on each request.
- Gemini route (`app/api/gemini/route.ts`): validates input, sends nearby KML spots (10 km) as delimited JSON. Models are pinned (`gemini-3.5-flash-lite`, then `gemini-3.1-flash-lite`) with minimal thinking; don't switch to `-latest` aliases (Google hot-swaps them to slower models). Retries: 2 attempts/model on 503/429, immediate fallback on timeout (8s/attempt, 25s total to stay under Heroku's 30s limit).
- `app/testGeo` is a debug page; `components/igViewer.tsx` is deprecated and unused.
- `tsconfig.tsbuildinfo`, `.next`, `next-env.d.ts` are generated; don't hand-edit.
- README contains only contribution flow (feature branch → PR to `main`); pushes to `main` deploy to production.

## Theming & UI primitives
- Each route has its own accent color: blue (home), amber (`/video`), red (`/map`), green (`/ail8d3`). Mapping lives in `components/ui/theme.tsx` (`ThemeShell`, `useAccent()`); the CSS variable `--accent` is set per `[data-theme]` in `app/globals.css`. Keep the hex values in both places in sync.
- Use `text-accent`, `border-accent/25`, `bg-accent/10` etc. instead of hard-coded colors. Canvas code gets the hex from `useAccent()`.
- Shared primitives: `components/ui/{Panel,SectionLabel,Button}`. Type utilities (`text-display`, `text-heading`, `text-body`, `text-caption`, `prose-sans`) are in `globals.css`.
- `app/template.tsx` replays the page-enter animation on navigation. All motion must respect `prefers-reduced-motion`.

## Seasonal themes
- `lib/season.ts` holds the schedule (US Central with daylight saving, start included, end not) and the inline script that the layout puts in `<head>`. The script sets `data-season` on `<html>` in the visitor's browser, so themes change on their dates with no deploy and pages stay prerendered.
- `app/season.css` styles each season off that attribute; `components/SeasonDecor.tsx` holds the decoration and `public/season/` its SVGs. With no `data-season` nothing applies and the site looks as usual.
- Seasons recur every year (`RULES` in `lib/season.ts`, windows built for 2025–2040): Valentine's Day Feb 7–15, St. Patrick's Day Mar 10–18, Christmas Dec 24–30, New Year's Dec 31–Jan 2. To add a season, add a rule, its CSS in `app/season.css` and a greeting in `components/home/brandHeader.tsx`.
- `components/ChristmasPresent.tsx`: a present in the corner on each full page load, Christmas only. Opening it picks a random emoji or image from `SURPRISES`. Closing it unopened keeps it away for that browser tab's session. Images are Tabler Icons (MIT) in `public/season/gifts/`.
- Page accents don't change with the season. Decoration stays behind the content or in its own space, never over the video, map or chat.
- Preview from the browser console: `document.documentElement.dataset.season = "new-year"` (or `"christmas"`, `"valentines"`, `"st-patricks"`).
