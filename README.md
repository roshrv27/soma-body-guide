# SOMA — The body, explained.

**Live:** [bgrv.pages.dev](https://bgrv.pages.dev) · **Repo:** [roshrv27/soma-body-guide](https://github.com/roshrv27/soma-body-guide)

A premium, fully open single-page field manual for the human body, built as a clearly superior alternative to [bodyguide.tech](https://bodyguide.tech/).

- **18 muscles** — training recipe, form mistakes that stall progress, stretches, exercises, when it hurts
- **89 exercises** — Home / Dumbbells / Gym variations with two-phase line-art demos, step-by-step cues, breathing, dosage, the form mistake, and how to scale easier or harder
- **23 organs** — core function, everyday habits that quietly damage them, a practical reversal plan, "do this today", warning signs
- **15 pain guides** — likely causes, what to do right now, gentle movement, prevention, red-flag tiers, related muscles

No X/Twitter follow gate. No sign-up. No paywall. No cookies. No tracking. Just deep links, search, a private shortlist and print/PDF export.

---

## Why it beats the original

| bodyguide.tech | SOMA |
| --- | --- |
| Locks every guide behind a "follow + link on X" gate | Open on first load — every guide, every exercise |
| 3.1 MB WebGL model (`body.bin`) that delays load and is unusable by keyboard | Lightweight custom SVG body atlas, fully keyboard-operable, with hotspots for all 56 guides (18 muscles, 23 organs, 15 pains) |
| No search, no deep links — everything is one long page | 12 clean routes, shareable URLs, `⌘K` / `Ctrl K` search across all 145 entries, filter deep links (`/exercises?equip=h&muscle=glutes&q=squat`) |
| One-sentence exercise blurbs and tiny thumbnails | Real coaching: numbered steps, tempo/dosage, breathing, a full "mistake that stalls progress" card with the fix, easier/harder scaling, muscles worked |
| No way to keep or print what matters | Private "My plan" (localStorage), 3-day starter week with one-click add/remove, print-ready plan and guides via "Print / save PDF" |
| Dead exercise sprite (`034`) shipped in the listing | Verified 89/89 sprites; dead ID removed |
| Generic cards and a cramped mobile canvas | Editorial design system: ivory paper, forest green, lime and coral accents, Instrument Serif + Manrope + DM Mono, film grain, animated seals, mobile-first layouts |
| Barely any safety routing | Every pain and organ guide ends with three clear red-flag tiers and emergency numbers (999/112 UK · 911 US/CA · 112 EU) plus an emergency-first banner on chest pain |

---

## Quick start

Requires a current Node LTS (built and tested on Node 22.22 with Vite 8 and React 19).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build → http://localhost:4173
```

`dist/` is a completely static site (~2.3 MB total including fonts and all 89 sprites).

### Deploying

**Live on Cloudflare Pages:** the `bgrv` project is linked to this GitHub repo's `main` branch — every push builds with `npm run build` (Node 22, set via `NODE_VERSION`) and publishes `dist/` to **https://bgrv.pages.dev**. `public/_redirects` (copied to `dist/_redirects`) supplies the SPA fallback. Pull requests get preview deployments.

To deploy elsewhere, upload `dist/` to any static host with SPA fallback:

- **Netlify / Cloudflare Pages (direct upload)** — `public/_redirects` is already included and copied to `dist/_redirects` (`/* /index.html 200`). Zero config.
- **Vercel** — add a rewrite of all paths to `/index.html`.
- **nginx** — `try_files $uri $uri/ /index.html;`.
- **Sub-path hosting** — set `base` in `vite.config.js` (e.g. `base: '/soma/'`); routes are client-side so the fallback still points at `index.html`.

---

## Routes

| Path | What it is |
| --- | --- |
| `/` | Home — hero, interactive body atlas (`#atlas`), the three pillars, featured exercises, comparisons, red-flag overview |
| `/muscles` | All 18 muscle groups, filterable by region |
| `/organs` | All 23 organs, filterable by system |
| `/pains` | All 15 pain guides, filterable by region |
| `/exercises` | All 89 exercises with equipment tabs, text search and muscle filter (state lives in the URL: `?equip=h\|d\|g&muscle=<id>&q=<text>`) |
| `/muscle/:id` | Muscle guide — recipe, stretch, form mistakes, filterable exercises, when it hurts, sources |
| `/organ/:id` | Organ guide — function, everyday damage, reversal plan, do-this-today, red flags, related pains, sources |
| `/pain/:id` | Pain guide — causes, what to do now, gentle movement, prevention, red-flag tiers, related muscles, sources |
| `/exercise/:id` | Exercise guide — animated two-phase demo, steps, form fix, scaling, muscles worked, related exercises |
| `/library` | Full index of every guide and exercise (145 entries) |
| `/plan` | My plan — saved exercises + guides, starter week, print / save PDF |
| `/about` | Why SOMA exists, editorial standards, credits and all 70 checked references |
| `*` | A useful 404 page ("This page has left the body.") with routes back |

Unknown slugs for a known type (e.g. `/exercise/034`) deliberately fall through to the same not-found page.

---

## Features

- **Interactive body atlas** — front/back SVG figure drawn from scratch. Three modes: **Pain** (15 guides, 13 front / 2 back with a numbered hot-spot for chest pain), **Muscles** (11 front / 7 back), **Organs** (23, anterior view). Switching views auto-selects a sensible guide on that side; the guide card lists the key sections inside and links to the full guide. Mode, view, index pills, hover/focus labels and hot-spot selection are all keyboard accessible.
- **Search (`⌘K` / `Ctrl K`, or the header button)** — searches muscles, organs, pain guides and exercises with a small relevance model (name matches beat tagline/description matches), quick-jump cards, suggestion chips, arrow-key navigation and `Enter` to open, `Esc` to close. The query resets on close.
- **My plan** — save any exercise, muscle, organ or pain guide from its card or detail page. Stored only in this browser. The plan page breaks items down by type, lets you remove or re-add items, and offers a 3-day starter week ("Foundation · Home", "Strength · Dumbbells", "Full body · Gym" — 20 exercises) with per-day add buttons and completion states.
- **Print / save PDF** — dedicated print styles for the plan and every guide: chrome, grain, reveals and animations are removed; content becomes a clean white document with link URLs preserved.
- **Exercise filters as URLs** — `/exercises?equip=g&muscle=chest` is shareable and restores the exact state; active chips summarise filters, and "Clear all" resets them.
- **Accessibility** — semantic headings and landmarks, skip link, visible focus rings, `aria-pressed` / `aria-current` / `aria-expanded`, labelled icon buttons, `aria-live` search result counts, keyboard-operable atlas and modal focus handling, `prefers-reduced-motion` support, and dark-on-light contrast throughout.
- **Motion** — scroll reveals (IntersectionObserver), two-frame sprite animation (2.1 s step-end) with pause control, rotating seal, hot-spot pulse; every animation is disabled under reduced motion or print.
- **SEO & metadata** — per-route `<title>` and description, Open Graph basics, favicon, semantic HTML.

---

## Project structure

```
index.html                 Vite entry; base meta + OG tags
public/
  favicon.svg              Forest tile, lime italic S, coral dot
  _redirects               SPA fallback for Netlify-style hosts
  exercises/<id>.webp      89 two-frame line-art sprites (700×316, ~14 KB each)
src/
  main.jsx                 Fonts + CSS imports, BrowserRouter, PlanProvider
  App.jsx                  Layout shell + routes + ScrollManager
  data/
    muscles.js             18 muscles (training recipe, mistakes, stretch, etc.)
    exercises.js           89 exercises (steps, mistake, breath, rx, easier, harder)
    organs.js              23 organs (harms, protect, today, red flags, relatedPains)
    pains.js               15 pain guides (causes, today, moves, prevention, red tiers, relatedMuscles)
    sources.js             70 unique reference URLs + credits
  lib/content.js           Derived indexes + shared content helpers (starter week, etc.)
  context/PlanContext.jsx  Plan state, localStorage persistence
  hooks/usePageMeta.js     Per-page title/description
  components/              Header, Footer, SearchModal, BodyMap, Seal, ExerciseCard, ExerciseSprite, ScrollManager, ui
  pages/                   Home, Muscles, Organs, Pains, Exercises + 4 detail pages, Library, Plan, About, NotFound
  styles/
    tokens.css             Design tokens, reset, typography, primitives, shared responsive, reduced motion
    chrome.css             Announce bar, header, mobile menu, search, footer, seal, sprite, exercise card
    home.css               Home hero, atlas section, pillars, featured, diff, red band, closing
    atlas.css              Body atlas layout and SVG styling
    library.css            Listing pages, cards, filters, library index, plan
    detail.css             Detail pages, red-flag tiers, print styles
    index.css              Import manifest
scripts/qa/
  cdp.mjs                  Minimal Chrome DevTools Protocol driver (no dependencies)
  flows.mjs                64-assertion end-to-end interaction suite (desktop + mobile)
  audit.mjs                Route auditor: overflow, console errors, broken images, title + h1
```

### Data & storage

- **Plan storage key:** `localStorage['soma:plan:v1']` — a plain JSON array of `{ "type": "exercise" | "muscle" | "organ" | "pain", "id": "<id>" }`. Invalid or unknown entries are ignored on load.
- **Exercises:** `id`, `name`, `equip` (`h` | `d` | `g`), `kit`, `muscles[]`, `desc`, `steps[]`, `mistake` (title, why, fix), `breath`, `rx`, `easier`, `harder`. 28 home / 24 dumbbells / 37 gym.
- **Sources:** each organ and pain guide cites keys from `src/data/sources.js` — NHS (61), Chartered Society of Physiotherapy (6), WHO, NHS inform and the National Eye Institute (1 each). The About page lists all 70 links.

---

## Content, credits & medical note

- **Exercise illustrations:** derived from [Everkinetic](https://github.com/everkinetic/data) data, licensed **CC BY-SA 4.0**. The two-phase sprites are black line art on transparency and are shown on light paper backgrounds in the UI. Attribution is in the About page, the home featured-exercise meta and the footer.
- **Exercise names** were checked against the original site's mapping; all 89 valid entries are covered. The instructions, mistakes, breathing, dosage and scaling notes are written specifically for SOMA.
- **Clinical references** are real, public NHS / NHS inform / WHO / CSP / NEI pages (70 unique URLs across the guides), not invented citations.
- **Not medical advice.** SOMA is an educational self-care reference. Every pain and organ guide ends with three tiers of warning signs and emergency numbers. Chest pain opens with an emergency-first banner. If something feels urgent, call emergency services.

---

## Quality checks

- **Route audit** at 1440×1000 and 390×844 across all main routes, all four detail types, a dead exercise ID and an unknown path: zero console errors, zero horizontal overflow, zero broken images, correct titles and `h1`s.
- **Interaction suite** (`scripts/qa/flows.mjs`, headless Chrome via CDP, 64 assertions, all passing): search (open, results, keyboard nav, Enter, ⌘K, Escape, quick cards, empty state, mobile dialog), atlas (modes, views, hot-spot counts, index pills, hot-spot click, guide bullets, hot chest anchor, navigation), plan (save/toggle, counts, breakdown, starter week add, single remove/re-add, clear all, persistence, guide removal), exercises (page count, tabs + URL params, search, muscle select, chips, clear, empty state, deep links), muscle filters + TOC anchors, 404 + recovery, prev/next, library (145 entries), about (70 sources), mobile menu/search/navigation.
- **Production build** (`npm run build`) and `npm run preview` smoke test on key routes: clean.

### Running the QA scripts

The suites use raw Chrome DevTools Protocol, so they have no dependencies beyond Node and Chrome.

```bash
# 1. Start the site
npm run dev

# 2. Start a Chrome you can drive (separate terminal)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/soma-qa about:blank &

# 3. Run
node scripts/qa/flows.mjs
node scripts/qa/audit.mjs 1440 1000 / /muscles /organs /pains /exercises /library /plan /about /muscle/chest /organ/heart /pain/chest /exercise/155 /nope
node scripts/qa/audit.mjs 390 844 / /muscles /pain/chest /exercise/155 /nope
```

`flows.mjs` exits non-zero if any assertion fails or a console error appears; `audit.mjs` exits non-zero on overflow, broken images or console errors. Set `BASE_URL` to audit another origin (e.g. `http://localhost:4173` for the production preview) and `CDP_URL` if Chrome listens elsewhere. Screenshots from `flows.mjs` are written to `scripts/qa/shots/` (gitignored).

### Audit

See [`AUDIT.md`](./AUDIT.md) for the original-site findings, data verification, design rationale and QA evidence. Raw crawl working files (extracted copies of the original site) were used locally for verification and are deliberately not committed.

---

Built as a static React 19 + Vite 8 SPA with `react-router-dom`, `lucide-react` and self-hosted fonts (Instrument Serif, Manrope, DM Mono). No backend, no analytics, no third-party scripts.

Code is MIT licensed (see [`LICENSE`](./LICENSE)); exercise illustrations derived from Everkinetic remain CC BY-SA 4.0.
