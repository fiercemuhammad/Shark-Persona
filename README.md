# Shark Persona

A marine temperament assessment and interactive shark encyclopedia built exclusively with **HTML5, CSS3, and Vanilla JavaScript**. No build step, backend, package manager, or internet connection required.

## Quick Start

1. Extract this ZIP archive.
2. Open the `shark-persona` folder.
3. Double-click **`index.html`** in any modern browser.

All quiz logic, scoring, photography, rare discovery mechanics, encyclopedia search, and local history run directly via the `file://` protocol.

## Included Media Assets

Every shark species ships with a cohesive, high-resolution underwater photograph in `assets/images/`:

| File | Subject | Used On |
|---|---|---|
| `ocean-hero-bg.jpg` | Pelagic ocean sunbeams backdrop | Homepage hero |
| `great-white-shark.jpg` | Great White Shark (*Carcharodon carcharias*) | Hero specimen, showcase, quiz result, encyclopedia, logbook |
| `hammerhead-shark.jpg` | Hammerhead Shark (*Sphyrna mokarran*) | Showcase, quiz result, encyclopedia, logbook |
| `mako-shark.jpg` | Shortfin Mako (*Isurus oxyrinchus*) | Showcase, quiz result, encyclopedia, logbook |
| `blacktip-reef-shark.jpg` | Blacktip Reef Shark (*Carcharhinus melanopterus*) | Showcase, quiz result, encyclopedia, logbook |
| `tiger-shark.jpg` | Tiger Shark (*Galeocerdo cuvier*) | Showcase, quiz result, encyclopedia, logbook |
| `whale-shark.jpg` | Whale Shark (*Rhincodon typus*) | Showcase, quiz result, encyclopedia, logbook |
| `nurse-shark.jpg` | Nurse Shark (*Ginglymostoma cirratum*) | Showcase, quiz result, encyclopedia, logbook |
| `thresher-shark.jpg` | Thresher Shark (*Alopias vulpinus*) | Showcase, quiz result, encyclopedia, logbook |
| `secret-rare-shark.jpg` | Goblin Shark (*Mitsukurina owstoni*) — 1-in-100 discovery | Rare result reveal, unlocked encyclopedia entry, logbook |

All media containers include graceful silhouette fallbacks if an image is ever moved or missing.

## Project Structure

```text
shark-persona/
├── index.html                  Homepage (hero, metrics, methodology, species index, rare teaser)
├── README.md                   Documentation
├── assets/
│   └── images/                 10 high-resolution underwater photographs
├── css/
│   ├── style.css               Design system, tokens, header/footer, homepage
│   ├── quiz.css                Assessment layout, progress rail, processing veil
│   ├── results.css             Full-bleed reveal hero, affinity chart, rare abyssal mode
│   ├── encyclopedia.css        Field guide grid/list views, filters, specimen modal
│   └── history.css             Discovery logbook KPIs, completion bar, entry cards
├── data/
│   └── sharks.js               Enriched species profiles, biology specs, rare specimen
├── js/
│   ├── icons.js                Photography-first media renderer + fallback silhouettes
│   ├── questions.js            12 balanced scenario prompts with weighted scoring
│   ├── scoring.js              Tally, normalized affinity %, tie-break, 1-in-100 crypto roll
│   ├── quiz.js                 Navigation, progress rail, keyboard shortcuts, validation
│   ├── results.js              Reveal controller, score chart, share, abyssal snow
│   ├── encyclopedia.js         Search, temperament filters, sorting, grid/list, deep links
│   ├── history.js              Grouped logbook, single delete, custom clear confirmation
│   ├── storage.js              localStorage / sessionStorage helpers & rare unlock state
│   ├── toast.js                Accessible toast notifications
│   ├── nav.js                  Scroll-aware header & responsive mobile drawer
│   ├── home.js                 Homepage specimen & gallery hydration
│   └── rare-shark.js           Console-only developer testing hook
└── pages/
    ├── quiz.html
    ├── results.html
    ├── encyclopedia.html
    └── history.html
```

## Key Features

- **Balanced 12-question assessment** with keyboard shortcuts (`1`–`4` select, `←`/`→` navigate, `Enter` continue), jump-to-question rail, validation, and reset.
- **Normalized scoring engine** displaying raw + percentage affinity across all 8 sharks with deterministic tie-breaking.
- **Genuine 1-in-100 rare shark discovery** using `crypto.getRandomValues` independently of quiz answers. Discovering the Goblin Shark unlocks its specimen dossier in the encyclopedia.
- **Interactive marine encyclopedia** with live search, temperament filtering, sorting, Grid/List toggle, specimen modal, and `#species-id` deep links.
- **Discovery logbook** saved strictly in `localStorage` with KPI stats, `X / 8` completion bar, filter pills, direct result re-opening (`results.html?entry=...`), single-entry deletion, and an in-page Clear All confirmation dialog.

## Developer Testing Hook (Rare Shark)

Open your browser DevTools console on `pages/quiz.html` to test the rare reveal without waiting for 1-in-100 odds:

```js
sharkPersonaDev.forceRare(true)   // next quiz submission discovers Goblin Shark
sharkPersonaDev.forceRare(false)  // next quiz submission skips rare roll
sharkPersonaDev.forceRare(null)   // restore genuine 1-in-100 odds
sharkPersonaDev.status()          // check current override
```
