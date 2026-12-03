import { CHAMPIONS, ROLES } from '../data/champions.ts';
import { SAMPLE_GRID_CORPUS } from '../data/sampleGridCorpus.ts';
import {
  advanceToNextFearlessGame,
  applyDraftAction,
  createInitialDraftState,
  DRAFT_SEQUENCE,
  evaluateDraft,
  getCurrentGameUnavailableChampions,
  getCurrentTurn,
  getFearlessLockedChampions,
  isChampionSelectable,
  undoDraftAction,
} from '../engine/draftEngine.ts';
import {
  fetchGridSeriesStateLive,
  GRID_OPEN_ACCESS_ENDPOINTS,
  GRID_SERIES_STATE_QUERY,
  parseGridPayload,
} from '../engine/gridAdapter.ts';
import { generateOpponentMacroReport, listTeams } from '../engine/macroScouting.ts';
import {
  escapeHtml,
  generateCoachHtmlReport,
  generateCoachMarkdownReport,
} from '../engine/reportExporter.ts';
import type {
  DraftState,
  FearlessMode,
  NormalizedSeries,
  OpponentMacroReport,
  Role,
  Side,
} from '../types.ts';
import { renderCompMetricsHtml, renderGoldCurveSvg, renderRiftHeatmapSvg } from './svgCharts.ts';

type TabId = 'draft' | 'scouting' | 'fearless' | 'grid';

interface AppStore {
  series: NormalizedSeries[];
  activeTab: TabId;
  selectedOpponent: string;
  draftState: DraftState;
  searchQuery: string;
  roleFilter: Role | 'ALL';
  gridStatusMsg: { kind: 'ok' | 'err'; text: string } | null;
}

function initStore(): AppStore {
  const initialIngest = parseGridPayload(SAMPLE_GRID_CORPUS, 'synthetic-sample');
  const series = initialIngest.series;
  const teams = listTeams(series).filter((t) => t !== 'Cloud9 Kia');
  const selectedOpponent = teams[0] ?? 'Team Liquid Honda';

  return {
    series,
    activeTab: 'draft',
    selectedOpponent,
    draftState: createInitialDraftState({
      ourTeamName: 'Cloud9 Kia',
      opponentTeamName: selectedOpponent,
      ourSide: 'blue',
      fearlessMode: 'hard',
      seriesFormat: 'bo5',
    }),
    searchQuery: '',
    roleFilter: 'ALL',
    gridStatusMsg: null,
  };
}

const store = initStore();

function getReport(): OpponentMacroReport {
  return generateOpponentMacroReport(store.series, store.selectedOpponent);
}

function triggerDownload(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderTopBar(report: OpponentMacroReport): void {
  const opponentSelect = document.getElementById('opponentSelect') as HTMLSelectElement;
  const teams = listTeams(store.series).filter((t) => t !== 'Cloud9 Kia');
  if (!teams.includes(store.selectedOpponent) && teams[0]) {
    store.selectedOpponent = teams[0];
  }

  opponentSelect.innerHTML = teams
    .map(
      (t) =>
        `<option value="${escapeHtml(t)}" ${t === store.selectedOpponent ? 'selected' : ''}>${escapeHtml(t)}</option>`
    )
    .join('');

  (document.getElementById('ourSideSelect') as HTMLSelectElement).value = store.draftState.ourSide;
  (document.getElementById('fearlessModeSelect') as HTMLSelectElement).value = store.draftState.fearlessMode;

  const pill = document.getElementById('dataOriginPill')!;
  const totalGames = store.series.reduce((s, sr) => s + sr.games.length, 0);
  if (report.dataOrigin === 'grid-live-api') {
    pill.textContent = `LIVE GRID API (${store.series.length}S · ${totalGames}G)`;
    pill.className = 'origin-pill live';
  } else if (report.dataOrigin === 'grid-json-upload') {
    pill.textContent = `GRID JSON LOADED (${store.series.length}S · ${totalGames}G)`;
    pill.className = 'origin-pill live';
  } else {
    pill.textContent = `SYNTHETIC SAMPLE CORPUS (${store.series.length}S · ${totalGames}G)`;
    pill.className = 'origin-pill';
  }
}

function renderDraftTab(report: OpponentMacroReport): void {
  const panel = document.getElementById('panel-draft')!;
  const evaluation = evaluateDraft(store.draftState, report);
  const turn = getCurrentTurn(store.draftState);
  const lockedAll = getFearlessLockedChampions(store.draftState);
  const lockedForActive = turn ? getFearlessLockedChampions(store.draftState, turn.side) : lockedAll;
  const currentUsed = getCurrentGameUnavailableChampions(store.draftState);

  const blueName = store.draftState.ourSide === 'blue' ? store.draftState.ourTeamName : store.selectedOpponent;
  const redName = store.draftState.ourSide === 'red' ? store.draftState.ourTeamName : store.selectedOpponent;
  const blueMetrics = store.draftState.ourSide === 'blue' ? evaluation.ourMetrics : evaluation.enemyMetrics;
  const redMetrics = store.draftState.ourSide === 'red' ? evaluation.ourMetrics : evaluation.enemyMetrics;

  const renderBanSlots = (side: Side, bans: string[]) => {
    const labels = side === 'blue' ? ['BB1', 'BB2', 'BB3', 'BB4', 'BB5'] : ['RB1', 'RB2', 'RB3', 'RB4', 'RB5'];
    return labels
      .map((lbl, idx) => {
        const champ = bans[idx];
        const isActive = turn?.side === side && turn.action === 'ban' && bans.length === idx;
        return `<div class="ban-slot ${champ ? 'filled' : ''} ${isActive ? 'active-slot' : ''}" title="${escapeHtml(champ ?? lbl)}">${escapeHtml(champ ?? lbl)}</div>`;
      })
      .join('');
  };

  const renderPickSlots = (side: Side, picks: DraftState['bluePicks']) => {
    const labels = side === 'blue' ? ['B1', 'B2', 'B3', 'B4', 'B5'] : ['R1', 'R2', 'R3', 'R4', 'R5'];
    return labels
      .map((lbl, idx) => {
        const p = picks[idx];
        const isActive = turn?.side === side && turn.action === 'pick' && picks.length === idx;
        if (!p) {
          return `
            <div class="pick-slot ${isActive ? 'active-slot' : ''}">
              <div class="pick-main"><span class="slot-code">${lbl}</span><span style="color:var(--text-2);font-size:12.5px;">${isActive ? 'Selecting now...' : 'Open pick slot'}</span></div>
            </div>`;
        }
        return `
          <div class="pick-slot filled ${side}">
            <div class="pick-main">
              <span class="slot-code">${escapeHtml(p.slotLabel)}</span>
              <span class="pick-name">${escapeHtml(p.champion)}</span>
            </div>
            <div style="display:flex;gap:4px;align-items:center;">
              ${p.isFlexAmbiguous ? '<span class="flex-chip">FLEX</span>' : ''}
              <span class="role-chip">${escapeHtml(p.assignedRole)}</span>
            </div>
          </div>`;
      })
      .join('');
  };

  const filteredChampions = CHAMPIONS.filter((c) => {
    const matchesSearch = !store.searchQuery || c.name.toLowerCase().includes(store.searchQuery.toLowerCase());
    const matchesRole = store.roleFilter === 'ALL' || c.roles.includes(store.roleFilter);
    return matchesSearch && matchesRole;
  });

  const turnBanner = turn
    ? `<span class="turn-badge ${turn.side}">${turn.side.toUpperCase()} ${turn.action.toUpperCase()} · ${turn.slotLabel}</span>
       <span style="font-weight:700;font-size:13.5px;">Game ${store.draftState.currentGameNumber}/${store.draftState.seriesFormat === 'bo5' ? 5 : 3} · ${turn.phase} (Step ${turn.index + 1}/20)</span>
       <span style="font-size:12px;color:var(--text-2);">Fearless Locked: <strong>${lockedAll.size}</strong> champs</span>`
    : `<span class="turn-badge done">DRAFT COMPLETE (20/20)</span>
       <span style="font-weight:700;font-size:13.5px;">Game ${store.draftState.currentGameNumber} locked — ready for stage or Game ${store.draftState.currentGameNumber + 1} Fearless!</span>`;

  const criticalAndWatchPinches = evaluation.fearlessPinchAlerts.slice(0, 4);

  panel.innerHTML = `
    <div class="draft-banner">
      <div class="turn-indicator">${turnBanner}</div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;">
        <button id="undoDraftBtn" class="btn btn-sm" type="button" ${store.draftState.history.length === 0 ? 'disabled' : ''}>Undo</button>
        <button id="autoStepBtn" class="btn btn-sm" type="button" ${!turn ? 'disabled' : ''}>Auto-Pick Top Rec</button>
        <button id="autoFinishBtn" class="btn btn-sm" type="button" ${!turn ? 'disabled' : ''}>Simulate Full Draft</button>
        <button id="nextFearlessBtn" class="btn btn-sm btn-primary" type="button" ${store.draftState.bluePicks.length === 0 && store.draftState.redPicks.length === 0 ? 'disabled' : ''}>
          Lock &amp; Advance to Game ${store.draftState.currentGameNumber + 1} (Fearless)
        </button>
        <button id="resetSeriesBtn" class="btn btn-sm btn-danger" type="button">Reset Series</button>
      </div>
    </div>

    <div class="draft-grid">
      <!-- BLUE SIDE -->
      <aside class="side-col blue">
        <div class="side-head">
          <h2>${escapeHtml(blueName)}</h2>
          <span class="side-tag blue">Blue · ${store.draftState.ourSide === 'blue' ? 'US' : 'OPP'}</span>
        </div>
        <div class="bans-row">${renderBanSlots('blue', store.draftState.blueBans)}</div>
        <div class="picks-list">${renderPickSlots('blue', store.draftState.bluePicks)}</div>
        ${renderCompMetricsHtml(blueMetrics, 'Blue')}
      </aside>

      <!-- CENTER COPILOT -->
      <div>
        <div class="panel-card">
          <div class="panel-head">
            <h3>${turn ? `Live Copilot Recommendations — ${turn.side.toUpperCase()} ${turn.action.toUpperCase()} (${turn.slotLabel})` : 'Draft Complete — Final Evaluation'}</h3>
            <span class="latency-pill">Deterministic · ${evaluation.computationTimeMs} ms</span>
          </div>
          ${
            turn
              ? `<div class="rec-list">
                  ${evaluation.recommendations
                    .slice(0, 5)
                    .map(
                      (r) => `
                    <div class="rec-item">
                      <div class="rec-left">
                        <div class="rec-top">
                          <span class="rec-champ">${escapeHtml(r.champion)}</span>
                          <span class="rec-score">${r.totalScore}/100</span>
                          ${r.tags.map((t) => `<span class="rec-tag">${escapeHtml(t)}</span>`).join('')}
                        </div>
                        <div class="rec-rationale">${escapeHtml(r.rationale)}</div>
                      </div>
                      <button class="btn btn-sm btn-primary lock-rec-btn" data-champ="${escapeHtml(r.champion)}" data-role="${escapeHtml(r.suggestedRole)}" type="button">
                        ${r.action === 'ban' ? 'Ban' : 'Pick'}
                      </button>
                    </div>`
                    )
                    .join('')}
                </div>`
              : `<div class="status-banner ok">All 20 draft actions locked. Click <strong>Lock &amp; Advance to Game ${store.draftState.currentGameNumber + 1}</strong> to carry Hard Fearless lockouts forward, or <strong>Export Dossier</strong> for stage printouts.</div>`
          }
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <h3>Champion Pool (${filteredChampions.length}/${CHAMPIONS.length})</h3>
            <span style="font-size:11.5px;color:var(--text-2);">${store.draftState.fearlessMode.toUpperCase()} Fearless enforced</span>
          </div>
          <div class="picker-controls">
            <input id="champSearchInput" class="search-input" type="search" placeholder="Search champion (e.g. Skarner, Orianna, Varus)..." value="${escapeHtml(store.searchQuery)}" />
            <div class="role-filters">
              ${(['ALL', ...ROLES] as const)
                .map(
                  (r) =>
                    `<button class="role-filter-btn ${store.roleFilter === r ? 'active' : ''}" data-role-filter="${r}" type="button">${r}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="champ-grid">
            ${filteredChampions
              .map((c) => {
                const check = isChampionSelectable(store.draftState, c.name);
                const isFearless = lockedForActive.has(c.name);
                const isUsed = currentUsed.has(c.name);
                let statusLbl = '';
                if (isFearless) statusLbl = 'FEARLESS LOCKED';
                else if (isUsed) statusLbl = 'TAKEN / BANNED';
                return `
                  <button class="champ-tile ${isFearless ? 'fearless-locked' : ''}" data-champ-pick="${escapeHtml(c.name)}" type="button" ${!check.ok ? 'disabled' : ''} title="${escapeHtml(check.reason ?? `Select ${c.name}`)}">
                    <span class="champ-tile-name">${escapeHtml(c.name)}</span>
                    <span class="champ-tile-meta">${c.roles.join('/')} · ${c.metaTier}</span>
                    ${statusLbl ? `<span class="champ-tile-status">${statusLbl}</span>` : ''}
                  </button>`;
              })
              .join('')}
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <h3>Stage Coach Win-Condition Briefing</h3>
          </div>
          <ul class="brief-list">
            ${evaluation.winConditionBrief.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- RED SIDE -->
      <aside class="side-col red">
        <div class="side-head">
          <h2>${escapeHtml(redName)}</h2>
          <span class="side-tag red">Red · ${store.draftState.ourSide === 'red' ? 'US' : 'OPP'}</span>
        </div>
        <div class="bans-row">${renderBanSlots('red', store.draftState.redBans)}</div>
        <div class="picks-list">${renderPickSlots('red', store.draftState.redPicks)}</div>
        ${renderCompMetricsHtml(redMetrics, 'Red')}
        <div class="pinch-list">
          <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--text-2);margin-block-start:4px;">
            Opponent Fearless Pool Pinch Radar
          </div>
          ${criticalAndWatchPinches
            .map(
              (a) => `<div class="pinch-card ${a.severity}"><strong>${escapeHtml(a.role)} · ${escapeHtml(a.playerName)}:</strong> ${escapeHtml(a.summary)}</div>`
            )
            .join('')}
        </div>
      </aside>
    </div>
  `;

  // Bind Draft War Room events
  panel.querySelector('#undoDraftBtn')?.addEventListener('click', () => {
    store.draftState = undoDraftAction(store.draftState);
    renderAll();
  });

  panel.querySelector('#autoStepBtn')?.addEventListener('click', () => {
    const top = evaluation.recommendations[0];
    if (!top) return;
    const res = applyDraftAction(store.draftState, top.champion, top.action === 'pick' ? top.suggestedRole : undefined);
    if (res.ok) store.draftState = res.state;
    renderAll();
  });

  panel.querySelector('#autoFinishBtn')?.addEventListener('click', () => {
    let st = store.draftState;
    for (let guard = 0; guard < 20 && getCurrentTurn(st); guard++) {
      const ev = evaluateDraft(st, report);
      const top = ev.recommendations[0];
      if (!top) break;
      const res = applyDraftAction(st, top.champion, top.action === 'pick' ? top.suggestedRole : undefined);
      if (!res.ok) break;
      st = res.state;
    }
    store.draftState = st;
    renderAll();
  });

  panel.querySelector('#nextFearlessBtn')?.addEventListener('click', () => {
    const res = advanceToNextFearlessGame(store.draftState, store.draftState.ourSide, true);
    if (res.ok) store.draftState = res.state;
    renderAll();
  });

  panel.querySelector('#resetSeriesBtn')?.addEventListener('click', () => {
    store.draftState = createInitialDraftState({
      ourTeamName: 'Cloud9 Kia',
      opponentTeamName: store.selectedOpponent,
      ourSide: store.draftState.ourSide,
      fearlessMode: store.draftState.fearlessMode,
      seriesFormat: store.draftState.seriesFormat,
    });
    renderAll();
  });

  panel.querySelectorAll<HTMLButtonElement>('.lock-rec-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const champ = btn.dataset.champ!;
      const role = btn.dataset.role as Role | undefined;
      const currentTurn = getCurrentTurn(store.draftState);
      const res = applyDraftAction(
        store.draftState,
        champ,
        currentTurn?.action === 'pick' ? role : undefined
      );
      if (res.ok) store.draftState = res.state;
      renderAll();
    });
  });

  panel.querySelectorAll<HTMLButtonElement>('[data-champ-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const champ = btn.dataset.champPick!;
      const res = applyDraftAction(store.draftState, champ);
      if (res.ok) store.draftState = res.state;
      renderAll();
    });
  });

  const searchInput = panel.querySelector<HTMLInputElement>('#champSearchInput');
  searchInput?.addEventListener('input', () => {
    store.searchQuery = searchInput.value;
    const pos = searchInput.selectionStart ?? searchInput.value.length;
    renderDraftTab(report);
    const reInput = document.querySelector<HTMLInputElement>('#champSearchInput');
    if (reInput) {
      reInput.focus();
      reInput.setSelectionRange(pos, pos);
    }
  });

  panel.querySelectorAll<HTMLButtonElement>('[data-role-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.roleFilter = btn.dataset.roleFilter as Role | 'ALL';
      renderDraftTab(report);
    });
  });
}

function renderScoutingTab(report: OpponentMacroReport): void {
  const panel = document.getElementById('panel-scouting')!;
  const fmtGold = (v: number) => `${v >= 0 ? '+' : ''}${v}g`;

  panel.innerHTML = `
    <div class="tag-row">
      ${report.macroIdentityTags.map((t) => `<span class="identity-tag">${escapeHtml(t)}</span>`).join('')}
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Record &amp; Side Selection Delta</div>
        <div class="kpi-value">${report.winRate}% <span style="font-size:14px;color:var(--text-2);">(${report.wins}W–${report.gamesPlayed - report.wins}L)</span></div>
        <div class="kpi-sub">Blue ${report.blueWinRate}% (${report.blueGames}G) · Red ${report.redWinRate}% (${report.redGames}G) · Delta <strong>${report.sideWinDelta >= 0 ? '+' : ''}${report.sideWinDelta}pp</strong></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Early &amp; Mid Gold Curve</div>
        <div class="kpi-value" style="color:${report.goldCurve.at15 >= 0 ? '#6ee7b7' : '#fda4af'}">${fmtGold(report.goldCurve.at15)} <span style="font-size:13px;color:var(--text-2);">@15m</span></div>
        <div class="kpi-sub">@10m ${fmtGold(report.goldCurve.at10)} · @20m ${fmtGold(report.goldCurve.at20)} · End ${fmtGold(report.goldCurve.end)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Voidgrubs · Herald · Early Tempo</div>
        <div class="kpi-value">${report.avgVoidgrubs} <span style="font-size:14px;color:var(--text-2);">Grubs/G</span></div>
        <div class="kpi-sub">Grub Majority ${report.grubMajorityRate}% · Herald ${report.heraldRate}% · FB ${report.firstBloodRate}% · FT ${report.firstTowerRate}%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Objective Setup &amp; Vision Control</div>
        <div class="kpi-value">${report.avgObjectiveSetupLeadSec}s <span style="font-size:13px;color:var(--text-2);">lead</span></div>
        <div class="kpi-sub">Vision ${report.avgVisionScorePerMin}/min · 1st Drake ${report.firstDragonRate}% · Soul ${report.dragonSoulRate}% · Barons ${report.avgBarons}/G</div>
      </div>
    </div>

    <div class="two-col">
      <div class="panel-card">
        <div class="panel-head">
          <h3>Gold-Diff Progression Curve (@10 / @15 / @20 / End)</h3>
          <span style="font-size:11.5px;color:var(--text-2);">Solid: Overall · Dashed Blue: Blue Side · Dashed Rose: Red Side</span>
        </div>
        ${renderGoldCurveSvg(report)}
        <div class="status-banner" style="margin-block-start:12px;">
          <strong>Side Selection Recommendation:</strong> ${escapeHtml(report.sideSelectionReason)}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>Summoner's Rift Jungle Proximity &amp; Vision Zones</h3>
          <span style="font-size:11.5px;color:var(--text-2);">0–100 intensity</span>
        </div>
        ${renderRiftHeatmapSvg(report.jungleProximity, report.teamName)}
      </div>
    </div>

    <div class="two-col">
      <div class="panel-card">
        <div class="panel-head"><h3>Priority Ban Targets vs ${escapeHtml(report.teamName)}</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Champion</th><th>Role</th><th>Threat</th><th>Stage Record</th><th>Banned vs Them</th><th>Reason</th></tr>
            </thead>
            <tbody>
              ${report.topBanTargets
                .map(
                  (b) => `
                <tr>
                  <td><strong>${escapeHtml(b.champion)}</strong></td>
                  <td><span class="role-chip">${escapeHtml(b.role)}</span></td>
                  <td><span class="rec-score">${b.threatScore}</span></td>
                  <td>${b.games > 0 ? `${b.winRate}% (${b.games}G)` : 'Respect-Banned'}</td>
                  <td>${b.bannedAgainstCount}/${report.gamesPlayed}G</td>
                  <td style="color:var(--text-2);">${escapeHtml(b.reason)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>Actionable Coach Exploits</h3></div>
        <ul class="brief-list">
          ${report.coachExploits.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-head"><h3>Player Champion Pools &amp; Fearless Resilience</h3></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Role</th><th>Player</th><th>Unique Champs</th><th>KDA</th><th>CS/m</th><th>Gold Share</th><th>Fearless Score</th><th>Top Stage Pool</th></tr>
          </thead>
          <tbody>
            ${report.players
              .map(
                (p) => `
              <tr>
                <td><span class="role-chip">${escapeHtml(p.role)}</span></td>
                <td><strong>${escapeHtml(p.playerName)}</strong></td>
                <td>${p.uniqueChampions} (${p.gamesPlayed}G)</td>
                <td>${p.kda}</td>
                <td>${p.avgCsPerMin}</td>
                <td>${p.goldSharePct}%</td>
                <td><span class="rec-score">${p.fearlessResilienceScore}/100</span></td>
                <td>${p.pool
                  .slice(0, 4)
                  .map((e) => `<span class="champ-pill">${escapeHtml(e.champion)} (${e.games}G · ${e.winRate}%)</span>`)
                  .join(' ')}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderFearlessTab(report: OpponentMacroReport): void {
  const panel = document.getElementById('panel-fearless')!;
  const locked = getFearlessLockedChampions(store.draftState);
  const evaluation = evaluateDraft(store.draftState, report);

  panel.innerHTML = `
    <div class="panel-card">
      <div class="panel-head">
        <h3>Bo5 Hard Fearless Series Tracker — ${escapeHtml(store.draftState.ourTeamName)} vs ${escapeHtml(report.teamName)}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="loadGame3ScenarioBtn" class="btn btn-sm btn-primary" type="button">
            Load Game 3 Hard Fearless Demo (20 Locked)
          </button>
          <button id="jumpToDraftBtn" class="btn btn-sm" type="button">Open Live Draft War Room</button>
        </div>
      </div>
      <p style="margin-block-start:0;font-size:12.5px;color:var(--text-2);">
        In <strong>Hard Fearless Draft</strong>, every champion picked by either team in Games 1–N is permanently removed for the remainder of the series. MacroDraft Pro cross-references locked champions against ${escapeHtml(report.teamName)}'s verified GRID stage pools to flag <strong>Pool Pinch Cliffs</strong> before Ban Phase 2.
      </p>

      <div class="series-games-grid">
        ${
          store.draftState.previousGames.length > 0
            ? store.draftState.previousGames
                .map(
                  (g) => `
              <div class="game-history-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-block-end:6px;">
                  <strong>Game ${g.gameNumber} (Completed)</strong>
                  <span class="role-chip">${g.bluePicks.length + g.redPicks.length} Locked</span>
                </div>
                <div style="font-size:11px;color:var(--blue);font-weight:700;">Blue Picks:</div>
                <div class="pill-list">${g.bluePicks.map((c) => `<span class="champ-pill locked">${escapeHtml(c)}</span>`).join('')}</div>
                <div style="font-size:11px;color:var(--red);font-weight:700;margin-block-start:7px;">Red Picks:</div>
                <div class="pill-list">${g.redPicks.map((c) => `<span class="champ-pill locked">${escapeHtml(c)}</span>`).join('')}</div>
              </div>`
                )
                .join('')
            : `<div class="game-history-card"><strong>Game 1 Active</strong><p style="font-size:12px;color:var(--text-2);margin-block-end:0;">No champions globally locked yet. Complete Game 1 in the Draft War Room or click <em>Load Game 3 Hard Fearless Demo</em> above to inspect mid-series pool depletion.</p></div>`
        }
      </div>

      <div class="status-banner">
        <strong>Total Globally Locked Champions:</strong> ${locked.size} &nbsp;·&nbsp;
        <strong>Active Mode:</strong> ${store.draftState.fearlessMode.toUpperCase()} FEARLESS &nbsp;·&nbsp;
        <strong>Current Game:</strong> Game ${store.draftState.currentGameNumber}
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-head"><h3>Opponent Role-by-Role Fearless Pool Depletion Matrix</h3></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Role</th><th>Player</th><th>Pinch Status</th><th>Locked / Unavailable</th><th>Proven Stage Champions Still Open</th></tr>
          </thead>
          <tbody>
            ${evaluation.fearlessPinchAlerts
              .map(
                (a) => `
              <tr>
                <td><span class="role-chip">${escapeHtml(a.role)}</span></td>
                <td><strong>${escapeHtml(a.playerName)}</strong></td>
                <td><span class="turn-badge ${a.severity === 'critical' ? 'red' : a.severity === 'watch' ? 'blue' : 'done'}">${a.severity.toUpperCase()}</span></td>
                <td>${a.lockedChampions.length ? a.lockedChampions.map((c) => `<span class="champ-pill locked">${escapeHtml(c)}</span>`).join(' ') : '<span style="color:var(--text-2);">None</span>'}</td>
                <td>${a.remainingProvenChampions.length ? a.remainingProvenChampions.map((c) => `<span class="champ-pill open">${escapeHtml(c)}</span>`).join(' ') : '<strong style="color:#fda4af;">0 PROVEN PICKS LEFT!</strong>'}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  panel.querySelector('#loadGame3ScenarioBtn')?.addEventListener('click', () => {
    // Load realistic Game 1 & Game 2 Hard Fearless lockouts tailored to current opponent's top pool!
    const g1Blue = ['K\'Sante', 'Sejuani', 'Orianna', 'Varus', 'Nautilus'];
    const g1Red = ['Ambessa', 'Viego', 'Azir', 'Jinx', 'Lulu'];
    const g2Blue = ['Renekton', 'Xin Zhao', 'Syndra', 'Aphelios', 'Braum'];
    const g2Red = ['Gnar', 'Lee Sin', 'Corki', 'Kai\'Sa', 'Rell'];
    store.draftState = {
      ...createInitialDraftState({
        ourTeamName: 'Cloud9 Kia',
        opponentTeamName: store.selectedOpponent,
        ourSide: 'blue',
        fearlessMode: 'hard',
        seriesFormat: 'bo5',
      }),
      currentGameNumber: 3,
      previousGames: [
        { gameNumber: 1, winner: 'blue', bluePicks: g1Blue, redPicks: g1Red, blueBans: ['Vi', 'Aurora', 'Yone', 'Rakan', 'Rumble'], redBans: ['Skarner', 'Kalista', 'Tristana', 'Maokai', 'Poppy'] },
        { gameNumber: 2, winner: 'red', bluePicks: g2Blue, redPicks: g2Red, blueBans: ['Vi', 'Aurora', 'Yone', 'Taliyah', 'Ashe'], redBans: ['Skarner', 'Kalista', 'Rumble', 'Ahri', 'Rakan'] },
      ],
    };
    renderAll();
  });

  panel.querySelector('#jumpToDraftBtn')?.addEventListener('click', () => {
    setActiveTab('draft');
  });
}

function renderGridTab(): void {
  const panel = document.getElementById('panel-grid')!;
  const statusBanner = store.gridStatusMsg
    ? `<div class="status-banner ${store.gridStatusMsg.kind}">${escapeHtml(store.gridStatusMsg.text)}</div>`
    : '';

  panel.innerHTML = `
    <div class="two-col">
      <div class="panel-card">
        <div class="panel-head">
          <h3>GRID Series State JSON Importer (Zero-Key Offline Ready)</h3>
        </div>
        <div id="gridDropzone" class="dropzone">
          <p style="margin-block-start:0;font-weight:700;">Drag &amp; drop a GRID Series State JSON file here</p>
          <p style="font-size:12px;color:var(--text-2);">
            Accepts official GRID GraphQL responses (<code>{ data: { seriesState } }</code>), GRID end-state JSON files, or multi-series batch arrays.
          </p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-block-start:12px;">
            <label class="btn btn-primary" style="cursor:pointer;">
              Choose JSON File
              <input id="gridFileInput" type="file" accept=".json,application/json" style="display:none;" />
            </label>
            <button id="loadDemoJsonBtn" class="btn" type="button">Inject Sample GRID JSON Series</button>
          </div>
        </div>
        ${statusBanner}
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>Optional Live GRID Open Access GraphQL Connector</h3>
        </div>
        <p style="margin-block-start:0;font-size:12px;color:var(--text-2);">
          Connects directly to Riot Games Open Access powered by GRID (<code>${GRID_OPEN_ACCESS_ENDPOINTS.seriesState}</code>) with your <code>x-api-key</code> header. Never stores keys server-side.
        </p>
        <div class="form-grid">
          <div class="field">
            <label for="gridSeriesIdInput">GRID Series ID</label>
            <input id="gridSeriesIdInput" type="text" placeholder="e.g. 2629390" />
          </div>
          <div class="field">
            <label for="gridApiKeyInput">x-api-key (GRID Open Access)</label>
            <input id="gridApiKeyInput" type="password" placeholder="Enter x-api-key..." autocomplete="off" />
          </div>
        </div>
        <button id="fetchLiveGridBtn" class="btn btn-primary" type="button">Fetch Series State via GraphQL</button>
        <details style="margin-block-start:12px;">
          <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--c9-cyan);">Inspect Official GRID GraphQL Query</summary>
          <pre class="code-box" style="margin-block-start:8px;">${escapeHtml(GRID_SERIES_STATE_QUERY)}</pre>
        </details>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-head">
        <h3>Ingested Series Corpus (${store.series.length} Series)</h3>
        <button id="restoreSampleBtn" class="btn btn-sm" type="button">Reset to Built-In Sample Corpus</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Series ID</th><th>Matchup</th><th>Format</th><th>Games</th><th>Patch</th><th>Tournament</th><th>Data Provenance</th></tr>
          </thead>
          <tbody>
            ${store.series
              .map(
                (s) => `
              <tr>
                <td style="font-family:var(--font-mono);font-size:11.5px;">${escapeHtml(s.seriesId)}</td>
                <td><strong>${escapeHtml(s.teams[0])}</strong> vs <strong>${escapeHtml(s.teams[1])}</strong></td>
                <td>${escapeHtml(s.format.toUpperCase())}</td>
                <td>${s.games.length}</td>
                <td>${escapeHtml(s.patch)}</td>
                <td style="color:var(--text-2);">${escapeHtml(s.tournamentName)}</td>
                <td><span class="role-chip">${escapeHtml(s.dataOrigin)}</span></td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const ingestText = (text: string, sourceLabel: string) => {
    const res = parseGridPayload(text, 'grid-json-upload');
    if (!res.ok) {
      store.gridStatusMsg = { kind: 'err', text: `Import failed: ${res.errors.join(' ')}` };
    } else {
      const existingIds = new Set(store.series.map((s) => s.seriesId));
      const added = res.series.filter((s) => !existingIds.has(s.seriesId));
      store.series = [...added, ...store.series];
      const importedOpp = res.series[0]?.teams.find((t) => t !== 'Cloud9 Kia') ?? res.series[0]?.teams[0];
      if (importedOpp) store.selectedOpponent = importedOpp;
      store.gridStatusMsg = {
        kind: 'ok',
        text: `Imported ${res.series.length} series (${res.series.reduce((n, s) => n + s.games.length, 0)} games) from ${sourceLabel}. ${res.warnings.length ? `Warnings: ${res.warnings.join(' ')}` : ''}`,
      };
    }
    renderAll();
  };

  const fileInput = panel.querySelector<HTMLInputElement>('#gridFileInput');
  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const text = await file.text();
    ingestText(text, file.name);
  });

  const dropzone = panel.querySelector<HTMLElement>('#gridDropzone');
  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone?.addEventListener('drop', async (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    ingestText(await file.text(), file.name);
  });

  panel.querySelector('#loadDemoJsonBtn')?.addEventListener('click', () => {
    const mockGraphQlResponse = {
      data: {
        seriesState: {
          ...SAMPLE_GRID_CORPUS[0]!,
          id: `uploaded-grid-demo-${Date.now().toString().slice(-4)}`,
          tournamentName: 'Uploaded GRID Series State Demo',
          dataOrigin: 'grid-json-upload',
        },
      },
    };
    ingestText(JSON.stringify(mockGraphQlResponse), 'GRID GraphQL JSON Demo Payload');
  });

  panel.querySelector('#fetchLiveGridBtn')?.addEventListener('click', async () => {
    const seriesId = (panel.querySelector('#gridSeriesIdInput') as HTMLInputElement).value;
    const apiKey = (panel.querySelector('#gridApiKeyInput') as HTMLInputElement).value;
    const res = await fetchGridSeriesStateLive(seriesId, apiKey);
    if (!res.ok) {
      store.gridStatusMsg = { kind: 'err', text: res.errors.join(' ') };
    } else {
      store.series = [...res.series, ...store.series];
      store.gridStatusMsg = { kind: 'ok', text: `Fetched live GRID series ${seriesId} (${res.series[0]?.games.length ?? 0} games).` };
    }
    renderAll();
  });

  panel.querySelector('#restoreSampleBtn')?.addEventListener('click', () => {
    store.series = parseGridPayload(SAMPLE_GRID_CORPUS, 'synthetic-sample').series;
    store.gridStatusMsg = { kind: 'ok', text: 'Restored built-in 12-series synthetic GRID sample corpus.' };
    renderAll();
  });
}

function setActiveTab(tab: TabId): void {
  store.activeTab = tab;
  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === tab));
  });
  (['draft', 'scouting', 'fearless', 'grid'] as TabId[]).forEach((id) => {
    const el = document.getElementById(`panel-${id}`)!;
    el.hidden = id !== tab;
  });
  renderAll();
}

function renderAll(): void {
  const report = getReport();
  renderTopBar(report);
  if (store.activeTab === 'draft') renderDraftTab(report);
  else if (store.activeTab === 'scouting') renderScoutingTab(report);
  else if (store.activeTab === 'fearless') renderFearlessTab(report);
  else renderGridTab();
}

function bootstrap(): void {
  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab as TabId));
  });

  document.getElementById('opponentSelect')?.addEventListener('change', (e) => {
    store.selectedOpponent = (e.target as HTMLSelectElement).value;
    store.draftState = { ...store.draftState, opponentTeamName: store.selectedOpponent };
    renderAll();
  });

  document.getElementById('ourSideSelect')?.addEventListener('change', (e) => {
    store.draftState = { ...store.draftState, ourSide: (e.target as HTMLSelectElement).value as Side };
    renderAll();
  });

  document.getElementById('fearlessModeSelect')?.addEventListener('change', (e) => {
    store.draftState = { ...store.draftState, fearlessMode: (e.target as HTMLSelectElement).value as FearlessMode };
    renderAll();
  });

  // Export Modal wiring
  const exportDialog = document.getElementById('exportDialog') as HTMLDialogElement;
  const exportPreview = document.getElementById('exportPreview')!;
  const exportStatus = document.getElementById('exportStatus')!;

  document.getElementById('openExportBtn')?.addEventListener('click', () => {
    const report = getReport();
    const evaluation = evaluateDraft(store.draftState, report);
    exportPreview.textContent = generateCoachMarkdownReport(report, store.draftState, evaluation);
    exportStatus.hidden = true;
    exportDialog.showModal();
  });

  document.getElementById('closeExportBtn')?.addEventListener('click', () => exportDialog.close());

  document.getElementById('copyMarkdownBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(exportPreview.textContent ?? '');
      exportStatus.textContent = 'Markdown dossier copied to clipboard.';
      exportStatus.hidden = false;
    } catch {
      exportStatus.textContent = 'Clipboard permission unavailable — use Download .md instead.';
      exportStatus.hidden = false;
    }
  });

  document.getElementById('downloadMarkdownBtn')?.addEventListener('click', () => {
    const slug = store.selectedOpponent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    triggerDownload(`macrodraft-briefing-vs-${slug}.md`, exportPreview.textContent ?? '', 'text/markdown;charset=utf-8');
    exportStatus.textContent = `Downloaded macrodraft-briefing-vs-${slug}.md`;
    exportStatus.hidden = false;
  });

  document.getElementById('downloadHtmlBtn')?.addEventListener('click', () => {
    const report = getReport();
    const evaluation = evaluateDraft(store.draftState, report);
    const html = generateCoachHtmlReport(report, store.draftState, evaluation);
    const slug = store.selectedOpponent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    triggerDownload(`macrodraft-briefing-vs-${slug}.html`, html, 'text/html;charset=utf-8');
    exportStatus.textContent = `Downloaded printable macrodraft-briefing-vs-${slug}.html`;
    exportStatus.hidden = false;
  });

  renderAll();
}

bootstrap();
