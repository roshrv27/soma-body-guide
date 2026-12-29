# Audit: bodyguide.tech → SOMA

This document records what the original [bodyguide.tech](https://bodyguide.tech/) gets right, where it falls short, and how SOMA was built in response.

## Method

- Fetched and read the original site's `index.html`, `app.js` and data files, and opened every guide and exercise entry.
- Extracted all 56 guides (18 muscles, 23 organs, 15 pain guides) and the exercise catalogue, then checked every link and every illustration.
- Captured the original interface and recorded asset weight, interaction paths and accessibility behaviour.
- Raw crawl working files (extracted guide data, `ex-mapping.json`, link results, sprite dump, reference screenshots) were kept locally for verification and are not committed, because they contain copies of the original site's content. This document is the permanent record of the findings.

## What the original does well

- A genuinely broad, plain-English catalogue: 18 muscles, 23 organs and 15 pain guides, each with real NHS / NHS inform / CSP references (69 external links in total).
- A consistent three-pillar structure (muscles / organs / pains) that maps well to what people actually search for.
- Line-art exercise illustrations and a visual 3D body as the entry point.
- Safety signage on chest pain and a short red-flag list on pain pages.

SOMA keeps all of this — same 18 / 23 / 15 coverage, expanded exercise detail, and a visual body atlas — and fixes the delivery.

## What holds the original back

| # | Finding | Evidence |
| --- | --- | --- |
| 1 | **Content is gated behind social follow + link** | Every guide is blocked until the visitor follows an X account and links back; the unlock is stored as `localStorage.bodyguide = 'open'`. Anyone arriving from search on a phone hits a wall before reading a word. |
| 2 | **Heavy 3D-first landing** | The hero loads a 3.1 MB `body.bin` WebGL model plus Three.js. On mobile it delays the content, and as a canvas it cannot be read or operated from a keyboard or screen reader. |
| 3 | **No search, no deep links** | There is no URL for an individual guide; every entry point lands on one long scrolling page. Nothing can be shared, bookmarked or opened in a new tab. |
| 4 | **Exercises are thin** | Each exercise gets a one-sentence instruction and a tiny thumbnail. There is no breathing, dosage, scaling or form-mistake guidance — the part that actually changes results. |
| 5 | **No way to keep or print** | No shortlist, no routine, no print or PDF. Visitors who want to save three guides have to screenshot them. |
| 6 | **Catalogue hygiene** | The exercise list ships 90 IDs, of which `034` has no drawing and no mapped data (image request 404s). |
| 7 | **Link caveat** | 69 external links: 63 return HTTP 200; 6 CSP pages return 403 to automated clients (bot protection) though they open normally in a browser. One link points at jsDelivr and one at z-anatomy — infrastructure rather than clinical reading. |
| 8 | **Mobile polish** | Heavy canvas on small screens, small tap targets, no persistent navigation model, no reduced-motion handling. |

## What SOMA does instead

| Original weakness | SOMA response |
| --- | --- |
| Social follow + link gate | **Nothing is gated.** First paint is the full manual. No sign-up, cookies, analytics or third-party scripts. |
| 3.1 MB WebGL body | **Hand-drawn SVG atlas** (~a few KB) covering all 56 guides: 15 pains (13 front / 2 back), 18 muscles (11 front / 7 back) and 23 organs. Three modes, front/back toggle, organ/label index, hot-spot selection, hover/focus labels, keyboard operable, guide card with "inside this guide" bullets. |
| No search | **`⌘K` / `Ctrl K` search** across all 145 entries with a relevance-scored index, quick-jump cards, suggestions, arrow-key navigation and an empty state. Resets cleanly on close. |
| No deep links | **12 clean routes** with per-page titles/descriptions; `/exercises` filters live in the query string (`equip`, `muscle`, `q`); dead or unknown slugs render a helpful 404. |
| One-sentence exercise blurbs | **Full coaching cards:** numbered steps, tempo/dose (`rx`), breathing cue, a dedicated **"The mistake that stalls progress"** card (the mistake, why it stalls you, the fix), easier/harder scaling, the muscles worked with links to their guides, and four related exercises. |
| Tiny thumbnails | **Two-phase 700×316 line-art sprites** (~14 KB each, 89/89 verified), displayed large on light paper with a grid, frame caption, manual pause control and reduced-motion fallback. |
| Dead sprite `034` | Removed; every remaining ID resolves to a local sprite and a complete data record. |
| No saves / print | **My plan:** private `localStorage` shortlist for any exercise or guide, type breakdown, remove/re-add, a **3-day starter week** (20 exercises across Home / Dumbbells / Gym, 25–35 min/day) with per-day add buttons and progress, plus **print / save PDF** styles for the plan and every guide. |
| Generic visuals | **Editorial design system:** warm ivory paper, deep forest, lime and coral; Instrument Serif display with italic accents, Manrope body, DM Mono labels; grain overlay, blueprint grid, rotating seal, scroll reveals, red-flag colour tiers. |
| Unclear safety routing | Every pain and organ guide ends with three **red-flag tiers** (Emergency / Urgent / Book a clinician) plus emergency numbers (999 or 112 UK · 911 US & Canada · 112 EU). Chest pain opens with an emergency-first banner and "call emergency services" copy. Every guide lists its checked references. |

## Data verification

| Check | Result |
| --- | --- |
| Muscle guides | 18 — ids match the original set |
| Organ guides | 23 — includes heart, brain, lungs, liver, kidneys, hormones, immune and sensory organs |
| Pain guides | 15 — chest flagged `hot` with emergency-first content |
| Exercises | 89 — 28 Home (`h`) · 24 Dumbbells (`d`) · 37 Gym (`g`) |
| Exercise names | Verified against the original `ex-mapping.json`; the only original ID not carried over is the dead `034` |
| Sprites | 89/89 files in `public/exercises/`, 700×316 two-frame WebP, 1.2 MB total. Every `<id>.webp` matches an exercise ID |
| Sources | 70 unique URLs in `src/data/sources.js` — NHS (61), CSP (6), WHO, NHS inform and NEI (1 each); every organ and pain guide cites resolvable keys |
| Plan storage | `localStorage['soma:plan:v1']` — plain JSON array of `{ type, id }` |
| Bundle | `dist/` ≈ 2.3 MB total including fonts and 89 sprites |

## QA evidence

- **Route audit** (1440×1000 and 390×844): `/`, `/muscles`, `/organs`, `/pains`, `/exercises`, `/library`, `/plan`, `/about`, `/muscle/chest`, `/organ/heart`, `/pain/chest`, `/exercise/155`, `/exercise/034`, `/nope` — zero console errors, zero horizontal overflow, zero broken images, correct `h1` and title on each.
- **Interaction suite** (`scripts/qa/flows.mjs`, headless Chrome over CDP, 64 assertions, all passing): search keyboard flow, quick cards, atlas modes/views/hot-spots/pills/navigation, save + plan summary + breakdown, starter week add (20 items, 3 days done), single remove/re-add, clear all, persistence across reload, guide add/remove, exercise filters + URL sync + deep links + empty state, muscle equipment filter, TOC anchor scroll, prev/next, 404 recovery, library 145 entries, about 70 sources, mobile hamburger/menu/search/dialog fit/navigation. Route audits use `scripts/qa/audit.mjs`.
- **Production preview** (`npm run preview`): `/`, `/pain/chest`, `/exercises`, `/exercise/155`, `/nope` all return 200 with SPA fallback, sprites served, no console errors.
- **Visual review:** desktop and mobile screenshots of every major page and detail section, plus open mobile menu and mobile search modal.

## Notes

- SOMA is an educational self-care reference, not a diagnostic tool. Red-flag tiers and emergency numbers are deliberately prominent and written to tell people when to stop reading and get help.
- Exercise line art derives from Everkinetic (CC BY-SA 4.0); attribution appears in the About page, footer and featured-exercise meta.
- No backend, accounts, cookies, analytics or third-party scripts exist in the app.
