# MacroDraft Pro — Cloud9 LoL Macro Scouting & Fearless Draft Copilot

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![TypeScript ES2022](https://img.shields.io/badge/TypeScript-ES2022_Zero_Browser_Deps-3178C6.svg)](tsconfig.json)
[![Java 21 + Gradle 9.2.1](https://img.shields.io/badge/Companion_CLI-Java_21_%2B_Gradle_9.2.1-02303A.svg)](companion-cli/)
[![Tests](https://img.shields.io/badge/Tests-56_TS_%2B_5_JUnit_5_PASS-22c55e.svg)](#run-full-verification-suite)
[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0ea5e9.svg)](https://liebreich-software.github.io/macrodraft-pro-cloud9/)

> **Built for the Cloud9 × JetBrains: Sky's The Limit Hackathon 2026**
> Category 2: *League of Legends — Macro Scouting & Draft Management System* (+ Bonus: *Best AI-Powered Workflow Story*)
>
> **Live Interactive War Room (Zero API Keys):** https://liebreich-software.github.io/macrodraft-pro-cloud9/
> **Demo Video (`02:35`, `< 3:00` limit):** `[INSERT PUBLIC YOUTUBE URL — 1080p Demo Master Ready]`

**MacroDraft Pro** replaces fragmented scrim spreadsheets and manual post-game PDFs with a **zero-latency (`< 15 ms`), 100% deterministic League of Legends coaching war room** engineered for **2025/2026 Hard Fearless Draft Bo3/Bo5 series** and **official GRID Esports Series State data**.

Judges and coaches can run the entire platform **locally in any browser with zero API keys required**, drag-and-drop real GRID Series State JSON exports, or connect live to **Riot Games Open Access powered by GRID**.

---

## Key Capabilities

### 1. Live Hard/Soft Fearless Draft War Room (`src/engine/draftEngine.ts`)
- **Official 20-Step Riot Tournament Draft State Machine:** Enforces exact Ban Phase 1 (`BB1–RB3`), Pick Phase 1 (`B1–R3`), Ban Phase 2 (`RB4–BB5`), and Pick Phase 2 (`R4–R5`) with Undo, Simulation, and illegal-selection prevention.
- **Bo3/Bo5 Hard & Soft Fearless Lockout Manager:** Advance cleanly from Game 1 → Game 5 while tracking every globally locked champion (`10`, `20`, `30`, `40` locked picks) and blocking wasted bans or illegal re-picks.
- **Fearless Pool Pinch Cliff Detector (Stage Edge):** Cross-references previous-game Fearless lockouts and active bans against the opponent's verified stage champion pools to trigger real-time `CRITICAL` / `WATCH` alerts the moment an enemy role drops to `≤ 1–2` proven picks remaining.
- **Flex-Ambiguity Tracking & Deterministic `< 15 ms` Copilot Scoring:** Ranks top Ban/Pick actions transparently across 6 auditable factors (`Opponent Threat`, `Matchup Counter Delta`, `Comp Synergy`, `Damage/Utility Balance Fill`, `Flex Value`, `Fearless Pinch`) plus live Team Comp Balance Bars (Early/Mid/Late scaling, Engage, Frontline, Waveclear, AP/AD split warnings) and a Stage Coach Win-Condition Briefing.

### 2. Multi-Series Opponent Macro Scouting (`src/engine/macroScouting.ts`)
- **Side-Selection Intelligence:** Computes exact Blue-Side vs Red-Side winrates, side win-delta, and recommends whether to take Blue (first-pick denial) or Red (R5 counter-pick leverage).
- **Early/Mid Economy & Objective Profiles:** Tracks First Blood %, First Tower %, Voidgrubs average & majority (`≥ 4/6`) %, Rift Herald %, First Dragon %, Dragon Soul %, Barons/game, Objective Setup Lead Time (seconds before spawn), and Vision Score/min.
- **Deterministic SVG Visualizers (`src/web/svgCharts.ts`):**
  - **Gold-Diff Progression Curve (`@10m / @15m / @20m / End`)** comparing Overall, Blue Side, and Red Side trajectories.
  - **Summoner's Rift Tactical Vision & Jungle Proximity Heatmap** across Top, Mid, Bot, Voidgrubs/Baron River, Dragon River, and Enemy Jungle Invade zones.
- **Priority Ban Matrix & Player Fearless Resilience Scores:** Automatically surfaces respect-banned champions (even when `0` games passed ban phase) and flags narrow-pool players vulnerable in Games 3–5.

### 3. Official GRID Esports Open Access Adapter (`src/engine/gridAdapter.ts`)
- Built directly against the official **Riot Games Open Access powered by GRID** GraphQL endpoints:
  - Central Data API: `https://api-op.grid.gg/central-data/graphql` (League of Legends `titleId: 3`)
  - Series State API: `https://api-op.grid.gg/live-data-feed/series-state/graphql` (header `x-api-key`)
- **Honest Data Provenance:** Ships with a built-in **12-series (31-game) Synthetic Sample Corpus** modeled faithfully on the GRID Series State schema (`seriesState -> games -> draftActions + teams -> objectives + players`) plus clearly separated `macroTelemetry` timeline extensions. Every UI badge and exported briefing explicitly distinguishes `SYNTHETIC SAMPLE CORPUS` vs `IMPORTED GRID SERIES STATE JSON` vs `LIVE GRID OPEN ACCESS API`.
- **Drag-and-Drop JSON Importer:** Accepts GraphQL `{ data: { seriesState } }` responses, GRID end-state JSON files, and multi-series arrays with strict non-throwing schema validation.

### 4. One-Click Coach Match-Prep Dossier Export (`src/engine/reportExporter.ts`)
- Generates stage-ready **Markdown (`.md`)** and **self-contained Printable HTML (`.html` with `@media print` styling)** match briefings with full XSS escaping.

### 5. JetBrains / Gradle 9.2.1 Companion CLI (`companion-cli/`)
- Java 21 + Gradle 9.2.1 pre-flight validator (`GridSeriesValidator`) that verifies GRID Series State JSON exports before coaches import them into the browser War Room, wired into `.idea/runConfigurations/` and `.junie/guidelines.md`.

---

## Architecture

```text
  GRID Open Access GraphQL / JSON Drop / 12-Series Sample Corpus
                              │
                              ▼
     ┌────────────────────────────────────────────────┐
     │  companion-cli (Java 21 + Gradle 9.2.1 CLI)    │  ◄── Pre-flight JSON validation
     └────────────────────────┬───────────────────────┘
                              ▼
     ┌────────────────────────────────────────────────┐
     │  src/engine/gridAdapter.ts (Schema Validator)  │  ◄── Provenance tagging
     └──────────┬─────────────────────────┬───────────┘
                ▼                         ▼
  ┌──────────────────────────┐ ┌──────────────────────────┐
  │ macroScouting.ts         │ │ draftEngine.ts (< 15 ms) │
  │ Blue/Red Δ · Gold Curve  │ │ 20-Step Riot Draft FSM   │
  │ Rift Proximity Heatmap   │ │ Hard/Soft Fearless Bo5   │
  │ Priority Ban Matrix      │ │ Pool Pinch Cliff Radar   │
  └─────────────┬────────────┘ └────────────┬─────────────┘
                └─────────────┬─────────────┘
                              ▼
     ┌────────────────────────────────────────────────┐
     │  Zero-Dep War Room UI (ES2022 + SVG + Dialog)  │
     │  + XSS-Safe Markdown / Printable HTML Exporter │
     └────────────────────────────────────────────────┘
```

---

## Screenshots

| Live Fearless Draft War Room (Desktop) | Opponent Macro Scouting (Desktop) |
|---|---|
| ![Live Draft War Room](screenshots/01_live_draft_war_room_desktop.png) | ![Opponent Macro Scouting](screenshots/02_opponent_macro_scouting_desktop.png) |

| Fearless Pool Pinch Matrix (Bo5 Game 3) | GRID Data Hub & Live Connector | Mobile War Room (390×844) |
|---|---|---|
| ![Fearless Pool Pinch Matrix](screenshots/03_fearless_pool_pinch_matrix_desktop.png) | ![GRID Data Hub](screenshots/04_grid_data_hub_desktop.png) | ![Mobile Draft War Room](screenshots/05_live_draft_mobile.png) |

---

## Quickstart (Zero API Keys Required)

### Prerequisites
- **Node.js 22+** (uses native `node:test` and strict TypeScript bundling via `esbuild`)
- *(Optional)* **JDK 21 + Gradle 9.2.1** for `companion-cli/`
- *(Optional)* **Python 3.11+ & Playwright** for headless Chromium E2E verification

### Build & Run Locally
```bash
npm install
npm run typecheck
npm run build
npm run serve
# Open http://127.0.0.1:4173
```

### Run Full Verification Suite
```bash
# 1. Strict TypeScript check + 56 Unit & Integration Tests
npm run typecheck && npm test

# 2. Headless Chromium Playwright E2E + 5 Screenshots (0 console/page errors)
python3 scripts/e2e_verify.py

# 3. Java 21 + Gradle 9.2.1 Companion CLI Tests & Pre-Flight Sample Validation
cd companion-cli && gradle --no-daemon test run
```

---

## Repository Structure
```text
├── .idea/runConfigurations/    # Ready-to-run WebStorm / IntelliJ IDEA launch configs
├── .junie/guidelines.md        # JetBrains Junie architectural invariants & verify commands
├── companion-cli/              # Java 21 + Gradle 9.2.1 GRID JSON pre-flight validator CLI
├── samples/                    # Standalone GraphQL-wrapped GRID sample JSON for drag & drop
├── screenshots/                # Verified headless Chromium desktop & mobile screenshots
├── scripts/                    # esbuild bundler, local static server, Playwright E2E verifier
├── src/
│   ├── types.ts                # Official GRID Series State & MacroDraft domain contracts
│   ├── data/                   # 62-champion pro roster & 12-series (31-game) synthetic GRID sample corpus
│   ├── engine/                 # gridAdapter, macroScouting, draftEngine, reportExporter
│   └── web/                    # Zero-dep War Room HTML/CSS/SVG/UI controller
├── tests/                      # 56 deterministic unit & integration tests (Node test runner)
├── DEVPOST_SUBMISSION.md       # Devpost entry copy & <3 min video walkthrough script
├── JETBRAINS_WORKFLOW_STORY.md # Honest workflow story for the $1,000 Bonus Track
└── LICENSE                     # Apache-2.0
```

---

## License
Licensed under the **Apache License 2.0** — see [LICENSE](LICENSE).
