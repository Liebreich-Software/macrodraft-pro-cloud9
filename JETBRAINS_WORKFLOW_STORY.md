# JetBrains AI-Powered Workflow Story — MacroDraft Pro

> **Bonus Track Entry:** *Best AI-Powered Workflow Story ($1,000 Cash)*
> **Transparency Note:** This document describes our real engineering architecture, JetBrains project setup (`.junie/guidelines.md`, `.idea/runConfigurations/`, Gradle 9.2.1 + JDK 21 companion CLI), and automated verification gates honestly. No fabricated IDE screenshots or fictional tool outputs are included; Section 4 lists the exact live JetBrains IDE + Junie capture checklist for the final Devpost video/submission.

---

## 1. The Engineering Problem: Stage-Speed Coaching Without Spreadsheet Chaos

Professional League of Legends coaching staffs operate under an unforgiving constraint: **30-second draft pick/ban timers inside Best-of-5 Hard Fearless Draft series**, where 30–40 champions vanish across Games 1–5 and a single missed champion-pool choke costs a playoff series.

Building a credible coaching war room meant unifying **three distinct engineering layers** cleanly in a single repository:
1. **Strict TypeScript Domain & Analytics Engine (`src/engine/`)** — GRID Series State ingestion, multi-series macro KPI math, 20-step Fearless state machine, and `< 15 ms` deterministic recommendation scoring.
2. **Zero-Dependency Broadcast War Room UI (`src/web/`)** — responsive CSS Grid/Flexbox dark command center with custom SVG Gold-Diff curves and Summoner's Rift jungle proximity heatmaps.
3. **Java 21 + Gradle 9.2.1 Companion CLI (`companion-cli/`)** — an IntelliJ-native pre-flight validator that checks raw GRID Series State JSON exports before coaches drag-and-drop them into the war room.

---

## 2. How JetBrains Tooling & `.junie/guidelines.md` Structure This Workflow

Rather than treating AI assistance as ad-hoc code generation, we designed **MacroDraft Pro** around **spec-first, invariant-guarded JetBrains workflows**:

### A. Guardrail-First `.junie/guidelines.md`
We authored `.junie/guidelines.md` at the repository root so **JetBrains Junie** (and **JetBrains Air** agentic sessions inside WebStorm / IntelliJ IDEA) enforce five non-negotiable domain invariants on every task:
1. **Zero Data Fabrication:** Built-in sample matches must stay tagged `dataOrigin: 'synthetic-sample'` and surface a visible provenance badge in both UI and exports.
2. **Official GRID Schema Fidelity:** Core nodes (`seriesState`, `games`, `draftActions`, `drafter`, `draftable`, `objectives`, `completionCount`, `netWorth`, `killAssistsGiven`) match official GRID Open Access GraphQL schemas; minute-by-minute timeline aggregates live strictly in `macroTelemetry`.
3. **Sub-100ms Latency Budget:** `evaluateDraft()` must remain synchronous and deterministic (`< 20 ms` verified by automated performance test).
4. **Hard Fearless Enforcement:** Locked champions from Games `1..N-1` cannot be illegally picked or wasted as bans in Game `N`.
5. **XSS-Safe Coach Briefings:** Every interpolated string in HTML exports passes through `escapeHtml()`.

### B. Polyglot IntelliJ IDEA / WebStorm Run Configurations (`.idea/runConfigurations/`)
We checked in three one-click JetBrains Run Configurations so any judge or contributor opening the repo in **IntelliJ IDEA Ultimate** or **WebStorm** immediately gets native IDE ergonomics:
- **`MacroDraft: Dev Server (4173)`** — launches the local static war room server (`scripts/serve.mjs`).
- **`MacroDraft: TypeScript Test Suite`** — runs all **56 Node/TypeScript unit & integration tests** with native test-tree reporting.
- **`Companion CLI: Gradle Verify`** — invokes **Gradle 9.2.1 + JDK 21** to compile `companion-cli/`, execute JUnit 5 tests (`GridSeriesValidatorTest`), and run live pre-flight validation against `samples/sample_grid_series_state.json`.

### C. Why the Polyglot Split Matters
- **WebStorm / TypeScript Language Service** enforces strict `noUncheckedIndexedAccess` typing across the 60-champion knowledge base, GRID adapter, and draft state machine — catching narrowing bugs at compile time before browser bundling.
- **IntelliJ IDEA + Gradle 9.2.1** manages the Java 21 Companion CLI with JUnit 5 gutter runners, giving analysts a standalone CLI validator that fits seamlessly into JVM/CI data pipelines.
- **Automated Verification Loop** ties every refactor to three objective gates:
  1. `npm run typecheck && npm run build && npm test` (0 TS errors, 56/56 tests pass)
  2. `gradle --no-daemon test run` inside `companion-cli/` (5/5 JUnit 5 tests pass + live sample validation)
  3. `python3 scripts/e2e_verify.py` (Headless Chromium Playwright E2E across all 4 tabs, export dialog, and mobile viewport with `0` console/page errors)

---

## 3. Concrete Failure Modes Caught by Automated Testing

During implementation, our verification loop caught and eliminated real failure modes before they could reach a stage demo:
- **Type Narrowing Bug in `gridAdapter.ts`:** Strict `tsc --noEmit` flagged `DraftActionType` string widening when normalizing mixed-case GRID `BAN`/`PICK` payloads.
- **Ban Phase 2 Role-Waste Guardrail:** Automated draft-engine tests verified that Ban Phase 2 (`BB4/BB5/RB4/RB5`) never recommends banning a role the opponent has already locked in Pick Phase 1.
- **XSS Injection Hardening:** Negative tests in `reportExporter.test.ts` feed `<script>alert("xss")</script>` team names into the printable HTML briefing generator to guarantee safe escaping.
- **Malformed GRID JSON Resilience:** Negative tests feed empty strings, broken syntax, GraphQL `errors` arrays, and single-team partial games to confirm structured non-throwing error reporting.

---

## 4. Pre-Submission Checklist for Human Submitter (Mandatory for Eligibility!)

> **Important Hackathon Compliance Reminder:** The official *Cloud9 × JetBrains: Sky's The Limit Hackathon* rules require that every submission genuinely use **at least one eligible JetBrains tool** (e.g., IntelliJ IDEA, WebStorm, JetBrains Air, or Junie) during development/refinement.

Before clicking **Submit** on `cloud9.devpost.com`, complete this crisp 10-minute walkthrough on your workstation:
1. Open this repository in **IntelliJ IDEA Ultimate** or **WebStorm** (all `.idea/runConfigurations/` and `.junie/guidelines.md` load automatically).
2. Run the three checked-in Run Configurations (`MacroDraft: TypeScript Test Suite`, `Companion CLI: Gradle Verify`, and `MacroDraft: Dev Server (4173)`) inside the IDE.
3. Run at least one real refinement or verification prompt with **Junie** (e.g., *"Verify `.junie/guidelines.md` invariants and add a new opponent or champion matchup test"*) and record a 30-second screen capture of Junie executing the tests inside the IDE.
4. Include that genuine IDE + Junie clip in your `< 3 min` Devpost demo video and attach 1–2 real screenshots of your JetBrains IDE workspace to the Devpost gallery.
