import { CHAMPIONS, getChampion, normalizeChampionName, ROLES } from '../data/champions.ts';
import type {
  ChampionProfile,
  CompArchetype,
  DraftEvaluation,
  DraftPick,
  DraftRecommendation,
  DraftState,
  DraftTurn,
  FearlessMode,
  FearlessPinchWarning,
  OpponentMacroReport,
  Role,
  Side,
  TeamCompMetrics,
} from '../types.ts';

/**
 * Official 20-step Riot Games Pro Tournament Draft Order:
 *  - Ban Phase 1:  BB1, RB1, BB2, RB2, BB3, RB3
 *  - Pick Phase 1: B1, R1, R2, B2, B3, R3
 *  - Ban Phase 2:  RB4, BB4, RB5, BB5
 *  - Pick Phase 2: R4, B4, B5, R5
 */
export const DRAFT_SEQUENCE: readonly DraftTurn[] = [
  { index: 0, phase: 'Ban Phase 1', side: 'blue', action: 'ban', slotLabel: 'BB1' },
  { index: 1, phase: 'Ban Phase 1', side: 'red', action: 'ban', slotLabel: 'RB1' },
  { index: 2, phase: 'Ban Phase 1', side: 'blue', action: 'ban', slotLabel: 'BB2' },
  { index: 3, phase: 'Ban Phase 1', side: 'red', action: 'ban', slotLabel: 'RB2' },
  { index: 4, phase: 'Ban Phase 1', side: 'blue', action: 'ban', slotLabel: 'BB3' },
  { index: 5, phase: 'Ban Phase 1', side: 'red', action: 'ban', slotLabel: 'RB3' },
  { index: 6, phase: 'Pick Phase 1', side: 'blue', action: 'pick', slotLabel: 'B1' },
  { index: 7, phase: 'Pick Phase 1', side: 'red', action: 'pick', slotLabel: 'R1' },
  { index: 8, phase: 'Pick Phase 1', side: 'red', action: 'pick', slotLabel: 'R2' },
  { index: 9, phase: 'Pick Phase 1', side: 'blue', action: 'pick', slotLabel: 'B2' },
  { index: 10, phase: 'Pick Phase 1', side: 'blue', action: 'pick', slotLabel: 'B3' },
  { index: 11, phase: 'Pick Phase 1', side: 'red', action: 'pick', slotLabel: 'R3' },
  { index: 12, phase: 'Ban Phase 2', side: 'red', action: 'ban', slotLabel: 'RB4' },
  { index: 13, phase: 'Ban Phase 2', side: 'blue', action: 'ban', slotLabel: 'BB4' },
  { index: 14, phase: 'Ban Phase 2', side: 'red', action: 'ban', slotLabel: 'RB5' },
  { index: 15, phase: 'Ban Phase 2', side: 'blue', action: 'ban', slotLabel: 'BB5' },
  { index: 16, phase: 'Pick Phase 2', side: 'red', action: 'pick', slotLabel: 'R4' },
  { index: 17, phase: 'Pick Phase 2', side: 'blue', action: 'pick', slotLabel: 'B4' },
  { index: 18, phase: 'Pick Phase 2', side: 'blue', action: 'pick', slotLabel: 'B5' },
  { index: 19, phase: 'Pick Phase 2', side: 'red', action: 'pick', slotLabel: 'R5' },
];

export function createInitialDraftState(opts: {
  ourTeamName?: string;
  opponentTeamName: string;
  ourSide?: Side;
  fearlessMode?: FearlessMode;
  seriesFormat?: 'bo3' | 'bo5';
}): DraftState {
  return {
    ourTeamName: opts.ourTeamName ?? 'Cloud9 Kia',
    opponentTeamName: opts.opponentTeamName,
    ourSide: opts.ourSide ?? 'blue',
    fearlessMode: opts.fearlessMode ?? 'hard',
    seriesFormat: opts.seriesFormat ?? 'bo5',
    currentGameNumber: 1,
    currentTurnIndex: 0,
    blueBans: [],
    redBans: [],
    bluePicks: [],
    redPicks: [],
    history: [],
    previousGames: [],
  };
}

export function getCurrentTurn(state: DraftState): DraftTurn | null {
  return DRAFT_SEQUENCE[state.currentTurnIndex] ?? null;
}

/**
 * Returns champions locked out by Fearless Draft rules for a given side.
 *  - 'hard': ALL champions picked by EITHER team in previous games are locked for BOTH teams.
 *  - 'soft': Only champions previously picked by THIS side are locked (simplified to side-consistent tracking).
 *  - 'standard': No cross-game lockouts.
 */
export function getFearlessLockedChampions(state: DraftState, forSide?: Side): Set<string> {
  const locked = new Set<string>();
  if (state.fearlessMode === 'standard') return locked;

  for (const prev of state.previousGames) {
    if (state.fearlessMode === 'hard' || !forSide) {
      for (const c of prev.bluePicks) locked.add(c);
      for (const c of prev.redPicks) locked.add(c);
    } else if (state.fearlessMode === 'soft') {
      const sidePicks = forSide === 'blue' ? prev.bluePicks : prev.redPicks;
      for (const c of sidePicks) locked.add(c);
    }
  }
  return locked;
}

export function getCurrentGameUnavailableChampions(state: DraftState): Set<string> {
  const used = new Set<string>();
  for (const c of state.blueBans) used.add(c);
  for (const c of state.redBans) used.add(c);
  for (const p of state.bluePicks) used.add(p.champion);
  for (const p of state.redPicks) used.add(p.champion);
  return used;
}

export function isChampionSelectable(state: DraftState, championName: string): { ok: boolean; reason?: string } {
  const turn = getCurrentTurn(state);
  if (!turn) return { ok: false, reason: 'Draft is already complete (20/20 actions).' };

  const norm = normalizeChampionName(championName);
  const currentUsed = getCurrentGameUnavailableChampions(state);
  if (currentUsed.has(norm)) {
    return { ok: false, reason: `${norm} is already banned or picked in Game ${state.currentGameNumber}.` };
  }

  // In Hard Fearless, previously picked champions cannot be picked (or usefully banned) again
  const lockedForSide = getFearlessLockedChampions(state, turn.side);
  if (turn.action === 'pick' && lockedForSide.has(norm)) {
    return { ok: false, reason: `${norm} is locked out by ${state.fearlessMode.toUpperCase()} Fearless Draft from an earlier game.` };
  }
  if (turn.action === 'ban' && state.fearlessMode === 'hard' && lockedForSide.has(norm)) {
    return { ok: false, reason: `${norm} is already globally locked out by Hard Fearless — banning it would waste a ban.` };
  }

  return { ok: true };
}

function chooseBestOpenRole(champ: ChampionProfile | undefined, existingPicks: DraftPick[]): Role {
  const taken = new Set(existingPicks.map((p) => p.assignedRole));
  if (champ) {
    const preferred = champ.roles.find((r) => !taken.has(r));
    if (preferred) return preferred;
  }
  return ROLES.find((r) => !taken.has(r)) ?? 'TOP';
}

export function applyDraftAction(
  state: DraftState,
  championName: string,
  explicitRole?: Role
): { ok: boolean; state: DraftState; error?: string } {
  const check = isChampionSelectable(state, championName);
  if (!check.ok) {
    return { ok: false, state, error: check.reason };
  }
  const turn = getCurrentTurn(state)!;
  const norm = normalizeChampionName(championName);
  const profile = getChampion(norm);

  const next: DraftState = {
    ...state,
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
    bluePicks: [...state.bluePicks],
    redPicks: [...state.redPicks],
    history: [...state.history],
    previousGames: [...state.previousGames],
    currentTurnIndex: state.currentTurnIndex + 1,
  };

  if (turn.action === 'ban') {
    if (turn.side === 'blue') next.blueBans.push(norm);
    else next.redBans.push(norm);
    next.history.push({ turnIndex: turn.index, side: turn.side, action: 'ban', champion: norm });
  } else {
    const picksArr = turn.side === 'blue' ? next.bluePicks : next.redPicks;
    const assignedRole = explicitRole ?? chooseBestOpenRole(profile, picksArr);
    const takenAfter = new Set([...picksArr.map((p) => p.assignedRole), assignedRole]);
    const remainingOpenFlexRoles = profile
      ? profile.roles.filter((r) => r === assignedRole || !takenAfter.has(r))
      : [assignedRole];

    picksArr.push({
      champion: norm,
      assignedRole,
      slotLabel: turn.slotLabel,
      turnIndex: turn.index,
      isFlexAmbiguous: remainingOpenFlexRoles.length >= 2 && picksArr.length < 4,
    });
    next.history.push({
      turnIndex: turn.index,
      side: turn.side,
      action: 'pick',
      champion: norm,
      assignedRole,
    });
  }

  return { ok: true, state: next };
}

export function undoDraftAction(state: DraftState): DraftState {
  if (state.history.length === 0) return state;
  const last = state.history[state.history.length - 1]!;
  const next: DraftState = {
    ...state,
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
    bluePicks: [...state.bluePicks],
    redPicks: [...state.redPicks],
    history: state.history.slice(0, -1),
    previousGames: [...state.previousGames],
    currentTurnIndex: Math.max(0, state.currentTurnIndex - 1),
  };

  if (last.action === 'ban') {
    if (last.side === 'blue') next.blueBans.pop();
    else next.redBans.pop();
  } else {
    if (last.side === 'blue') next.bluePicks.pop();
    else next.redPicks.pop();
  }
  return next;
}

export function advanceToNextFearlessGame(
  state: DraftState,
  winner: Side | null = null,
  swapSides = true
): { ok: boolean; state: DraftState; error?: string } {
  const maxGames = state.seriesFormat === 'bo5' ? 5 : 3;
  if (state.currentGameNumber >= maxGames) {
    return { ok: false, state, error: `Series already at final game (Game ${maxGames} of ${state.seriesFormat.toUpperCase()}).` };
  }
  if (state.bluePicks.length === 0 && state.redPicks.length === 0) {
    return { ok: false, state, error: 'Lock at least one pick before advancing to the next Fearless game.' };
  }

  const archived = {
    gameNumber: state.currentGameNumber,
    winner,
    bluePicks: state.bluePicks.map((p) => p.champion),
    redPicks: state.redPicks.map((p) => p.champion),
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
  };

  return {
    ok: true,
    state: {
      ...state,
      ourSide: swapSides ? (state.ourSide === 'blue' ? 'red' : 'blue') : state.ourSide,
      currentGameNumber: state.currentGameNumber + 1,
      currentTurnIndex: 0,
      blueBans: [],
      redBans: [],
      bluePicks: [],
      redPicks: [],
      history: [],
      previousGames: [...state.previousGames, archived],
    },
  };
}

export function evaluateTeamComp(picks: DraftPick[]): TeamCompMetrics {
  if (picks.length === 0) {
    return {
      early: 0,
      mid: 0,
      late: 0,
      engage: 0,
      frontline: 0,
      waveclear: 0,
      apSharePct: 50,
      adSharePct: 50,
      primaryArchetype: 'Front-to-Back',
      flexAmbiguityCount: 0,
      warnings: [],
    };
  }

  const profiles = picks
    .map((p) => getChampion(p.champion))
    .filter((c): c is ChampionProfile => Boolean(c));

  const n = Math.max(1, profiles.length);
  const scaleAvg = (fn: (c: ChampionProfile) => number) =>
    Math.round((profiles.reduce((s, c) => s + fn(c), 0) / n) * 10);

  const early = scaleAvg((c) => c.early);
  const mid = scaleAvg((c) => c.mid);
  const late = scaleAvg((c) => c.late);
  const engage = Math.min(100, Math.round((profiles.reduce((s, c) => s + c.engage, 0) / Math.min(5, n)) * 11));
  const frontline = Math.min(100, Math.round((profiles.reduce((s, c) => s + c.frontline, 0) / Math.min(5, n)) * 12));
  const waveclear = scaleAvg((c) => c.waveclear);

  const apRaw = profiles.reduce((s, c) => s + c.apRatio, 0);
  const adRaw = profiles.reduce((s, c) => s + c.adRatio, 0);
  const dmgTotal = Math.max(0.01, apRaw + adRaw);
  const apSharePct = Math.round((apRaw / dmgTotal) * 100);
  const adSharePct = 100 - apSharePct;

  const archCounts = new Map<CompArchetype, number>();
  for (const c of profiles) {
    for (const a of c.archetypes) {
      archCounts.set(a, (archCounts.get(a) ?? 0) + 1);
    }
  }
  const primaryArchetype =
    [...archCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Front-to-Back';

  const flexAmbiguityCount = picks.filter((p) => p.isFlexAmbiguous).length;
  const warnings: string[] = [];

  if (picks.length >= 3 && adSharePct >= 78) {
    warnings.push(`Heavy AD Damage Skew (${adSharePct}% AD) — enemy Steelcaps/Armor stacks hard.`);
  }
  if (picks.length >= 3 && apSharePct >= 78) {
    warnings.push(`Heavy AP Damage Skew (${apSharePct}% AP) — enemy Mercury's/Kaenic Rookern spikes hard.`);
  }
  if (picks.length >= 4 && engage < 55) {
    warnings.push('Low Hard Engage — hard to force neutral objective fights from behind.');
  }
  if (picks.length >= 4 && frontline < 45) {
    warnings.push('Thin Frontline — vulnerable to poke and dive burst without face-check tank.');
  }
  if (picks.length >= 4 && waveclear < 58) {
    warnings.push('Low Waveclear — weak Baron defense and slow mid-lane priority rotations.');
  }

  return {
    early,
    mid,
    late,
    engage,
    frontline,
    waveclear,
    apSharePct,
    adSharePct,
    primaryArchetype,
    flexAmbiguityCount,
    warnings,
  };
}

export function detectFearlessPinchAlerts(
  state: DraftState,
  opponentReport: OpponentMacroReport
): FearlessPinchWarning[] {
  const enemySide: Side = state.ourSide === 'blue' ? 'red' : 'blue';
  const enemyPicks = enemySide === 'blue' ? state.bluePicks : state.redPicks;
  const enemyFilledRoles = new Set(enemyPicks.map((p) => p.assignedRole));
  const lockedFearless = getFearlessLockedChampions(state, enemySide);
  const currentUsed = getCurrentGameUnavailableChampions(state);

  const alerts: FearlessPinchWarning[] = [];

  for (const player of opponentReport.players) {
    // Skip roles the opponent has already locked in this game
    if (enemyFilledRoles.has(player.role)) continue;

    const proven = player.pool.map((e) => e.champion);
    const locked = proven.filter((c) => lockedFearless.has(c) || currentUsed.has(c));
    const remaining = proven.filter((c) => !lockedFearless.has(c) && !currentUsed.has(c));

    let severity: 'critical' | 'watch' | 'safe' = 'safe';
    let summary = `${player.playerName} (${player.role}) still has ${remaining.length} proven stage picks open.`;

    if (remaining.length <= 1 && proven.length >= 2) {
      severity = 'critical';
      summary = `PINCH CLIFF: ${player.playerName} (${player.role}) has only ${remaining.length === 0 ? '0' : remaining[0]} proven pick left! Ban/steal forces untested off-meta.`;
    } else if (remaining.length === 2) {
      severity = 'watch';
      summary = `Pinch Watch: ${player.playerName} (${player.role}) down to 2 proven picks (${remaining.join(', ')}). Phase-2 bans can fully choke this role.`;
    }

    alerts.push({
      role: player.role,
      playerName: player.playerName,
      remainingProvenChampions: remaining,
      lockedChampions: locked,
      severity,
      summary,
    });
  }

  const order = { critical: 0, watch: 1, safe: 2 };
  return alerts.sort((a, b) => order[a.severity] - order[b.severity]);
}

function buildBanRecommendations(
  state: DraftState,
  activeSide: Side,
  opponentReport: OpponentMacroReport,
  pinchAlerts: FearlessPinchWarning[]
): DraftRecommendation[] {
  const enemySide: Side = activeSide === 'blue' ? 'red' : 'blue';
  const enemyPicks = enemySide === 'blue' ? state.bluePicks : state.redPicks;
  const ourPicks = activeSide === 'blue' ? state.bluePicks : state.redPicks;
  const enemyFilledRoles = new Set(enemyPicks.map((p) => p.assignedRole));

  const threatMap = new Map(opponentReport.topBanTargets.map((t) => [t.champion, t]));
  const pinchChampMap = new Map<string, FearlessPinchWarning>();
  for (const alert of pinchAlerts) {
    if (alert.severity === 'critical' || alert.severity === 'watch') {
      for (const c of alert.remainingProvenChampions) {
        pinchChampMap.set(c, alert);
      }
    }
  }

  const recs: DraftRecommendation[] = [];

  for (const champ of CHAMPIONS) {
    const check = isChampionSelectable(state, champ.name);
    if (!check.ok) continue;

    // In Ban Phase 2, heavily deprioritize banning roles the enemy already filled!
    const openEnemyRoles = champ.roles.filter((r) => !enemyFilledRoles.has(r));
    if (enemyPicks.length >= 3 && openEnemyRoles.length === 0) continue;

    const threat = threatMap.get(champ.name);
    const opponentThreat = threat
      ? Math.min(40, Math.round(threat.threatScore * 0.42))
      : champ.metaTier === 'S+'
        ? 22
        : champ.metaTier === 'S'
          ? 14
          : 7;

    // Does this enemy champion hard-counter OUR already-picked champions?
    let counterMatches = 0;
    for (const ourPick of ourPicks) {
      if (champ.counters.includes(ourPick.champion)) counterMatches++;
    }
    const counterDelta = Math.min(25, counterMatches * 13);

    // Does this enemy champion synergize dangerously with enemy picks?
    let synMatches = 0;
    for (const ep of enemyPicks) {
      if (champ.synergies.includes(ep.champion)) synMatches++;
    }
    const compSynergy = Math.min(18, synMatches * 9);

    const flexValue = champ.roles.length >= 2 && enemyPicks.length <= 2 ? 12 : champ.roles.length >= 2 ? 6 : 0;

    const pinch = pinchChampMap.get(champ.name);
    const fearlessPinch = pinch ? (pinch.severity === 'critical' ? 22 : 13) : 0;

    const balanceFill = champ.metaTier === 'S+' ? 8 : champ.metaTier === 'S' ? 4 : 0;
    const totalScore = Math.min(
      99,
      Math.round(opponentThreat + counterDelta + compSynergy + balanceFill + flexValue + fearlessPinch)
    );

    const tags: string[] = [];
    if (threat && threat.threatScore >= 60) tags.push(`Target Ban (${threat.threatScore})`);
    if (pinch) tags.push(`Fearless Pinch: ${pinch.role}`);
    if (counterMatches > 0) tags.push(`Protects Our Draft`);
    if (synMatches > 0) tags.push(`Breaks Enemy Combo`);
    if (champ.roles.length >= 2) tags.push(`${champ.roles.length}x Flex Deny`);

    const rationaleParts: string[] = [];
    if (threat) rationaleParts.push(`${opponentReport.teamName} priority (${threat.reason}).`);
    if (pinch) rationaleParts.push(`Chokes ${pinch.playerName}'s remaining ${pinch.role} pool.`);
    if (counterMatches > 0) rationaleParts.push(`Counters ${counterMatches} of our locked picks.`);
    if (synMatches > 0) rationaleParts.push(`High combo synergy with enemy picks.`);
    if (rationaleParts.length === 0) rationaleParts.push(`High-priority ${champ.metaTier}-tier meta ban.`);

    recs.push({
      champion: champ.name,
      suggestedRole: openEnemyRoles[0] ?? champ.roles[0]!,
      action: 'ban',
      totalScore,
      breakdown: {
        opponentThreat,
        counterDelta,
        compSynergy,
        balanceFill,
        flexValue,
        fearlessPinch,
      },
      tags: tags.slice(0, 3),
      rationale: rationaleParts.join(' '),
    });
  }

  return recs.sort((a, b) => b.totalScore - a.totalScore || a.champion.localeCompare(b.champion)).slice(0, 8);
}

function buildPickRecommendations(
  state: DraftState,
  activeSide: Side,
  opponentReport: OpponentMacroReport,
  pinchAlerts: FearlessPinchWarning[]
): DraftRecommendation[] {
  const ourPicks = activeSide === 'blue' ? state.bluePicks : state.redPicks;
  const enemyPicks = activeSide === 'blue' ? state.redPicks : state.bluePicks;
  const ourFilledRoles = new Set(ourPicks.map((p) => p.assignedRole));
  const ourMetrics = evaluateTeamComp(ourPicks);
  const threatMap = new Map(opponentReport.topBanTargets.map((t) => [t.champion, t]));
  const pinchChamps = new Set(
    pinchAlerts
      .filter((a) => a.severity !== 'safe')
      .flatMap((a) => a.remainingProvenChampions)
  );

  const recs: DraftRecommendation[] = [];

  for (const champ of CHAMPIONS) {
    const check = isChampionSelectable(state, champ.name);
    if (!check.ok) continue;

    const openRoles = champ.roles.filter((r) => !ourFilledRoles.has(r));
    if (openRoles.length === 0) continue;
    const suggestedRole = openRoles[0]!;

    // 1. Matchup Counter Delta vs Enemy Picks
    let countersEnemy = 0;
    let counteredByEnemy = 0;
    for (const ep of enemyPicks) {
      const epProfile = getChampion(ep.champion);
      if (champ.counters.includes(ep.champion)) countersEnemy++;
      if (epProfile?.counters.includes(champ.name)) counteredByEnemy++;
    }
    const counterDelta = Math.max(0, Math.min(28, 10 + countersEnemy * 11 - counteredByEnemy * 8));

    // 2. Comp Synergy with Our Picks
    let synCount = 0;
    for (const op of ourPicks) {
      const opProfile = getChampion(op.champion);
      if (champ.synergies.includes(op.champion) || opProfile?.synergies.includes(champ.name)) {
        synCount++;
      }
    }
    const compSynergy = Math.min(26, synCount * 11 + (ourPicks.length === 0 ? 10 : 4));

    // 3. Damage & Utility Balance Fill
    let balanceFill = 10;
    if (ourPicks.length >= 2) {
      if (ourMetrics.adSharePct >= 70 && champ.apRatio >= 0.7) balanceFill += 10;
      if (ourMetrics.apSharePct >= 70 && champ.adRatio >= 0.7) balanceFill += 10;
      if (ourMetrics.adSharePct >= 75 && champ.adRatio >= 0.8) balanceFill -= 7;
      if (ourMetrics.apSharePct >= 75 && champ.apRatio >= 0.8) balanceFill -= 7;
      if (ourMetrics.engage < 60 && champ.engage >= 8) balanceFill += 6;
      if (ourMetrics.frontline < 50 && champ.frontline >= 8) balanceFill += 6;
      if (ourMetrics.waveclear < 62 && champ.waveclear >= 8) balanceFill += 4;
    }
    // Macro exploit bonus: vs slow-early opponent, boost early tempo; vs early-falloff opponent, boost scaling
    if (opponentReport.goldCurve.at10 <= -400 && champ.early >= 8) balanceFill += 4;
    if (opponentReport.goldCurve.at10 >= 400 && opponentReport.goldCurve.end < 0 && champ.late >= 8) balanceFill += 4;
    balanceFill = Math.max(0, Math.min(26, balanceFill));

    // 4. Flex Value (especially strong in Pick Phase 1: B1–B3, R1–R3)
    const isEarlyRotation = ourPicks.length < 3;
    const flexValue = champ.roles.length >= 2 ? (isEarlyRotation ? 14 : 6) : 0;

    // 5. Denial / Steal value from opponent's top pool + Fearless Pinch steal
    const threat = threatMap.get(champ.name);
    const opponentThreat = threat ? Math.min(12, Math.round(threat.threatScore * 0.14)) : champ.metaTier === 'S+' ? 8 : 4;
    const fearlessPinch = pinchChamps.has(champ.name) ? 10 : 0;

    const totalScore = Math.min(
      99,
      Math.round(counterDelta + compSynergy + balanceFill + flexValue + opponentThreat + fearlessPinch)
    );

    const tags: string[] = [suggestedRole];
    if (countersEnemy > 0) tags.push(`Counters ${countersEnemy} Enemy`);
    if (synCount > 0) tags.push(`Combo x${synCount}`);
    if (champ.roles.length >= 2 && isEarlyRotation) tags.push(`Flex (${champ.roles.join('/')})`);
    if (fearlessPinch > 0) tags.push('Fearless Steal');

    const reasons: string[] = [];
    if (countersEnemy > 0) {
      const victims = enemyPicks.filter((ep) => champ.counters.includes(ep.champion)).map((ep) => ep.champion);
      reasons.push(`Counters ${victims.join(', ')}.`);
    }
    if (synCount > 0) {
      const partners = ourPicks
        .filter((op) => champ.synergies.includes(op.champion) || getChampion(op.champion)?.synergies.includes(champ.name))
        .map((op) => op.champion);
      reasons.push(`Synergizes with ${partners.join(', ')}.`);
    }
    if (ourPicks.length >= 2 && ourMetrics.adSharePct >= 70 && champ.apRatio >= 0.7) {
      reasons.push('Balances heavy AD profile with magic damage.');
    } else if (ourPicks.length >= 2 && ourMetrics.apSharePct >= 70 && champ.adRatio >= 0.7) {
      reasons.push('Balances heavy AP profile with physical threat.');
    }
    if (champ.roles.length >= 2 && isEarlyRotation) {
      reasons.push(`Masks ${champ.roles.join('/')} flex assignment in Pick Phase 1.`);
    }
    if (reasons.length === 0) {
      reasons.push(`Strong ${champ.metaTier}-tier ${suggestedRole} anchor (${champ.archetypes[0]}).`);
    }

    recs.push({
      champion: champ.name,
      suggestedRole,
      action: 'pick',
      totalScore,
      breakdown: {
        opponentThreat,
        counterDelta,
        compSynergy,
        balanceFill,
        flexValue,
        fearlessPinch,
      },
      tags: tags.slice(0, 3),
      rationale: reasons.join(' '),
    });
  }

  return recs.sort((a, b) => b.totalScore - a.totalScore || a.champion.localeCompare(b.champion)).slice(0, 8);
}

export function evaluateDraft(state: DraftState, opponentReport: OpponentMacroReport): DraftEvaluation {
  const t0 = performance.now();

  const ourPicks = state.ourSide === 'blue' ? state.bluePicks : state.redPicks;
  const enemyPicks = state.ourSide === 'blue' ? state.redPicks : state.bluePicks;

  const ourMetrics = evaluateTeamComp(ourPicks);
  const enemyMetrics = evaluateTeamComp(enemyPicks);
  const fearlessPinchAlerts = detectFearlessPinchAlerts(state, opponentReport);

  const turn = getCurrentTurn(state);
  let recommendations: DraftRecommendation[] = [];
  if (turn) {
    recommendations =
      turn.action === 'ban'
        ? buildBanRecommendations(state, turn.side, opponentReport, fearlessPinchAlerts)
        : buildPickRecommendations(state, turn.side, opponentReport, fearlessPinchAlerts);
  }

  // Synthesize Concise Stage-Coach Win-Condition Briefing
  const winConditionBrief: string[] = [];
  if (ourPicks.length === 0) {
    winConditionBrief.push(
      `Pre-Draft Plan (${state.ourSide.toUpperCase()} Side vs ${opponentReport.teamName}): ${opponentReport.sideSelectionReason}`
    );
    if (opponentReport.topBanTargets[0]) {
      winConditionBrief.push(
        `Phase 1 Priority Deny: ${opponentReport.topBanTargets.slice(0, 3).map((b) => b.champion).join(', ')}.`
      );
    }
  } else {
    winConditionBrief.push(
      `Identity: ${ourMetrics.primaryArchetype} (${ourMetrics.apSharePct}% AP / ${ourMetrics.adSharePct}% AD) vs Enemy ${enemyMetrics.primaryArchetype}.`
    );
    if (ourMetrics.early >= enemyMetrics.early + 6) {
      winConditionBrief.push(
        `Early Spike Window (0–15m): Force 6:00 Voidgrubs & 14:00 Herald fights — our Early index (${ourMetrics.early}) out-tempos enemy (${enemyMetrics.early}).`
      );
    } else if (ourMetrics.late >= enemyMetrics.late + 6) {
      winConditionBrief.push(
        `Scaling Win-Con (25m+): Trade neutral objectives calmly pre-15m and play for 2–3 item Dragon Soul / Baron teamfights (Late ${ourMetrics.late} vs ${enemyMetrics.late}).`
      );
    } else {
      winConditionBrief.push(
        `Mid-Game Setup Window (15–25m): Arrive 50s+ before Dragon/Atakhan spawns to leverage Engage (${ourMetrics.engage}) and Waveclear (${ourMetrics.waveclear}).`
      );
    }
  }

  const criticalPinch = fearlessPinchAlerts.find((a) => a.severity === 'critical');
  if (criticalPinch) {
    winConditionBrief.push(criticalPinch.summary);
  }
  if (opponentReport.coachExploits[0]) {
    winConditionBrief.push(`Opponent Macro Exploit: ${opponentReport.coachExploits[0]}`);
  }
  if (ourMetrics.warnings[0]) {
    winConditionBrief.push(`Draft Risk Guardrail: ${ourMetrics.warnings[0]}`);
  }

  const computationTimeMs = Math.max(0.1, Math.round((performance.now() - t0) * 100) / 100);

  return {
    ourMetrics,
    enemyMetrics,
    recommendations,
    fearlessPinchAlerts,
    winConditionBrief,
    computationTimeMs,
  };
}
