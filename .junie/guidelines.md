# JetBrains Junie Project Guidelines — MacroDraft Pro

## 1. Mission & Architecture
MacroDraft Pro is a deterministic **League of Legends Macro Scouting & Fearless Draft Copilot** built for the **Cloud9 × JetBrains: Sky's The Limit Hackathon 2026**.

- `src/types.ts` — Shared GRID Central Data / Series State GraphQL schema types & coaching domain contracts.
- `src/engine/gridAdapter.ts` — Parses official GRID Open Access GraphQL payloads (`api-op.grid.gg/live-data-feed/series-state/graphql`), end-state JSON files, and batch arrays. Never throw on malformed JSON; always return structured `GridIngestResult`.
- `src/engine/macroScouting.ts` — Deterministic multi-series opponent KPI math (Blue vs Red win-delta, Gold curve `@10/@15/@20/End`, Voidgrubs/Herald/Dragon/Baron control, Vision & Jungle Proximity, Fearless Resilience).
- `src/engine/draftEngine.ts` — Official 20-step pro tournament draft state machine + Hard/Soft Fearless Bo3/Bo5 lockout manager + `<15ms` deterministic Ban/Pick recommender + Pool Pinch Cliff detector.
- `src/web/` — Zero-dependency browser War Room UI (ES2022, native `<dialog>`, ARIA tabs, deterministic SVG visualizations).
- `companion-cli/` — Java 21 + Gradle 9.2.1 pre-flight GRID JSON validator CLI.

## 2. Hard Invariants (Do Not Break)
1. **Never fabricate real-match provenance:** Any built-in sample dataset MUST retain `dataOrigin: 'synthetic-sample'` and surface its sample badge in the UI and exported reports.
2. **Official GRID Schema fidelity:** Core fields (`seriesState`, `games`, `draftActions`, `drafter`, `draftable`, `objectives`, `completionCount`, `netWorth`, `killAssistsGiven`) must remain compatible with official GRID Open Access responses; minute-by-minute derived fields belong strictly inside `macroTelemetry`.
3. **Sub-100ms Stage Latency:** `evaluateDraft()` must stay synchronous, deterministic, and complete in `< 20 ms` with zero network calls.
4. **Hard Fearless Enforcement:** Once a champion is picked in Game `k`, neither team may pick or waste a ban on it in Games `k+1..5` under Hard Fearless mode.
5. **XSS-Safe Exports:** All dynamic strings interpolated into HTML briefings or DOM templates MUST pass through `escapeHtml()`.

## 3. Verification Checklist (Run Before Every Commit)
```bash
npm run typecheck
npm run build
npm test
python3 scripts/e2e_verify.py
(cd companion-cli && gradle test run)
```
