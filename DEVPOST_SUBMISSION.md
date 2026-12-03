# Devpost Submission Packet — MacroDraft Pro

- **Hackathon:** Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 (`https://cloud9.devpost.com/`)
- **Primary Track:** Category 2 — *League of Legends: Macro Scouting & Draft Management System*
- **Bonus Track:** *Best AI-Powered Workflow Story*
- **License:** Apache-2.0
- **Live Interactive Demo (GitHub Pages, Zero API Keys):** `https://liebreich-software.github.io/macrodraft-pro-cloud9/`
- **Public GitHub Repository:** `https://github.com/Liebreich-Software/macrodraft-pro-cloud9`
- **Bonus Workflow Story Document:** `https://github.com/Liebreich-Software/macrodraft-pro-cloud9/blob/main/JETBRAINS_WORKFLOW_STORY.md`
- **Demo Video (YouTube, Public, `< 3:00` — Master `02:35` ready):** `[INSERT PUBLIC YOUTUBE URL]`

---

## Project Title
**MacroDraft Pro — Cloud9 LoL Macro Scouting & Fearless Draft Copilot**

## Tagline (≤ 120 chars)
Sub-15ms Hard Fearless Draft Copilot, Pool-Pinch Cliff Radar & GRID Macro Scouting War Room for Pro LoL Coaches.

---

## Inspiration
In 2025/2026 competitive League of Legends, **Hard Fearless Draft** completely transformed Best-of-3 and Best-of-5 series preparation. By Games 4 and 5, 30–40 meta champions are permanently locked out for both teams, yet coaching staffs still juggle static spreadsheets, disconnected match-history tabs, and manual champion-pool notes under ruthless 30-second stage pick/ban timers.

We built **MacroDraft Pro** to answer one question a Cloud9 head coach actually faces on stage:
*"Given this opponent's verified GRID macro tendencies AND the 20 champions already locked out in Games 1–2, which exact Ban or Pick breaks their remaining champion pool right now?"*

---

## What It Does
1. **Live Hard/Soft Fearless Draft War Room (`< 15 ms` deterministic copilot):**
   - Full 20-step official Riot tournament draft state machine (`BB1–R5`) with Undo, Full Draft Simulation, and Bo3/Bo5 cross-game Hard/Soft Fearless lockout enforcement.
   - **Fearless Pool Pinch Cliff Detector:** Automatically flags `CRITICAL` / `WATCH` alerts whenever an enemy player's verified stage pool drops to `≤ 1–2` remaining open champions, boosting Phase-2 choke bans and steals in real time.
   - **6-Factor Auditable Recommendations:** Scores every legal Ban or Pick across Opponent Threat, Matchup Counter Delta, Comp Synergy, Damage/Utility Balance (AP/AD split, Engage, Frontline, Waveclear), Pick-Phase-1 Flex Ambiguity, and Fearless Pinch value.
2. **Multi-Series Opponent Macro Scouting Report:**
   - Computes Blue-vs-Red Side Win-Delta and concrete **Side-Selection Recommendations**, First Blood / First Tower / Voidgrubs / Herald / Dragon Soul / Baron control, Objective Setup Lead Time (sec), and Vision/min.
   - Interactive deterministic SVG **Gold-Diff Progression Curve (`@10/@15/@20/End`)** (Overall vs Blue vs Red) and **Summoner's Rift Jungle Proximity & Vision Heatmap**.
3. **Official GRID Open Access Adapter & Zero-Key Offline Readiness:**
   - Parses official **GRID Series State GraphQL** responses (`api-op.grid.gg/live-data-feed/series-state/graphql`, `x-api-key`), drag-and-drop end-state JSON files, and multi-series arrays with strict non-throwing schema validation.
   - Ships with a clearly labeled **12-series (31-game) Synthetic Sample Corpus** so judges can test every feature offline with zero API keys.
4. **One-Click Stage Briefing Export:**
   - Exports XSS-safe **Markdown (`.md`)** and **Printable HTML (`.html`)** Coach Match-Prep Dossiers.
5. **JetBrains / Gradle 9.2.1 Companion CLI (`companion-cli/`):**
   - Java 21 + Gradle 9.2.1 pre-flight GRID JSON validator integrated with `.idea/runConfigurations/` and `.junie/guidelines.md`.

---

## How We Built It
- **Core Engine & UI:** Strict TypeScript (`ES2022`), zero external browser runtime dependencies, bundled cleanly via `esbuild`, modern semantic HTML5 (`<dialog>`, ARIA tabs), CSS Grid/Flexbox/logical properties, and custom SVG visualizers.
- **Companion CLI:** Java 21 + Gradle 9.2.1 + JUnit 5 (`companion-cli/`).
- **JetBrains Tooling:** Configured for IntelliJ IDEA / WebStorm with checked-in `.idea/runConfigurations/` and `.junie/guidelines.md` guardrails.
- **Verification:** `56` Node/TypeScript unit & integration tests + `5` JUnit 5 Gradle tests + Headless Chromium Playwright E2E suite verifying all 4 workspaces, export modal, and mobile responsiveness with `0` console/page errors.

---

## Challenges We Ran Into
- **Honest GRID Schema Compatibility Without Hardcoding Unverified Fields:** Official GRID Series State payloads expose core match/game/draft/team/player/objective fields while minute-by-minute positional/gold timelines live in derived event feeds. We solved this by cleanly isolating derived timeline fields under an optional `macroTelemetry` extension so minimal raw GRID Series State JSON payloads still ingest seamlessly with zero errors.
- **Ban Phase 2 Intelligence:** Naive ban recommenders keep suggesting champions for lanes the opponent already locked in Pick Phase 1. We built role-closure filtering so Ban Phase 2 focuses strictly on the enemy's remaining open roles and Pinch Cliffs.

---

## Methodology & JetBrains Tooling (Required Submission Write-Up)
- **Deterministic Coaching Methodology:** Rather than prompting an unconstrained LLM on stage (too slow and hallucination-prone under 30s timers), MacroDraft Pro computes a transparent 6-factor score in `< 15 ms`: `Opponent Threat`, `Matchup Counter Delta`, `Comp Synergy`, `Damage/Utility Balance`, `Pick-Phase-1 Flex Ambiguity`, and `Fearless Pool Pinch`. Every recommendation shows its exact point breakdown and provenance (`SYNTHETIC SAMPLE CORPUS` vs `IMPORTED GRID JSON` vs `LIVE GRID API`).
- **JetBrains Tooling Integration:** Built as a polyglot TypeScript (`src/`) + Java 21 / Gradle 9.2.1 (`companion-cli/`) workspace with checked-in **IntelliJ IDEA / WebStorm** Run Configurations (`.idea/runConfigurations/`) and **JetBrains Junie** invariant guardrails (`.junie/guidelines.md`) enforcing zero data fabrication, official GRID schema fidelity, sub-100ms latency, Hard Fearless lockout correctness, and XSS-safe HTML exports. See [`JETBRAINS_WORKFLOW_STORY.md`](JETBRAINS_WORKFLOW_STORY.md) for the full workflow story.

---

## Built With
`TypeScript` · `HTML5` · `CSS3` · `SVG` · `Java 21` · `Gradle 9.2.1` · `JUnit 5` · `esbuild` · `Playwright` · `GRID Esports Open Access GraphQL API` · `JetBrains IntelliJ IDEA / WebStorm / Junie`

---

## `< 3 Minute` Demo Video Script (Target Runtime: `2:35`)

| Timestamp | Visual / Screen | Narration Beat |
|---|---|---|
| **0:00 – 0:20** | Open **MacroDraft Pro** (`Live Fearless Draft War Room`) | "Coaches have 30 seconds per pick/ban in Best-of-5 Hard Fearless Draft. By Game 3, 20 champions are gone — spreadsheets break under pressure. Meet **MacroDraft Pro**, a sub-15 millisecond LoL Macro Scouting and Fearless Draft Copilot built for Cloud9 coaches." |
| **0:20 – 0:55** | Switch to **2. Opponent Macro Scouting** (`Team Liquid Honda` → `100 Thieves`) | "First, pre-match prep. MacroDraft Pro ingests official GRID Series State data — here running our transparently labeled 12-series synthetic sample corpus with zero API keys needed. Immediately we see Team Liquid's +Blue-Side bias, Voidgrubs priority on the Summoner's Rift proximity map, Gold-Diff curve at 10/15/20 minutes, and actionable coach exploits." |
| **0:55 – 1:35** | Switch to **3. Fearless Series & Pool Pinch Matrix** (`100 Thieves`) → click **Load Game 3 Hard Fearless Demo (20 Locked)** | "Now here is what wins Game 3–5 on stage: the **Fearless Pool Pinch Cliff Detector**. With 20 champions globally locked across Games 1 and 2, MacroDraft Pro flags a `CRITICAL` Pinch Cliff on 100 Thieves' Jungler — down to 1 proven stage champion remaining." |
| **1:35 – 2:05** | Jump to **1. Live Fearless Draft War Room** → click top recommendations → click **Simulate Full Draft** → click **Export Dossier** | "Back in the War Room, the deterministic engine computes counter matchups, AP/AD damage balance, flex ambiguity, and Pinch bans in under 15 milliseconds. With one click, coaches export a stage-ready Markdown or printable HTML match briefing." |
| **2:05 – 2:35** | Show **4. GRID Data Hub** (inject sample GRID JSON) + quick clip of **IntelliJ IDEA / WebStorm** running `.idea` configs, `companion-cli` Gradle 9.2.1 tests, and `.junie/guidelines.md` | "Under the hood, coaches can drag-and-drop real GRID JSON exports or query `api-op.grid.gg` directly. Everything is verified end-to-end in our JetBrains workflow — 56 TypeScript tests, our Java 21 Gradle 9.2.1 GRID validator CLI, and headless Chromium E2E tests with zero console errors. Thank you!" |
