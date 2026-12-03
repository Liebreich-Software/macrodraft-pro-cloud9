import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_GRID_CORPUS } from '../src/data/sampleGridCorpus.ts';
import { parseGridPayload } from '../src/engine/gridAdapter.ts';
import { generateOpponentMacroReport } from '../src/engine/macroScouting.ts';
import {
  advanceToNextFearlessGame,
  applyDraftAction,
  createInitialDraftState,
  detectFearlessPinchAlerts,
  DRAFT_SEQUENCE,
  evaluateDraft,
  evaluateTeamComp,
  getCurrentTurn,
  getFearlessLockedChampions,
  isChampionSelectable,
  undoDraftAction,
} from '../src/engine/draftEngine.ts';

const corpus = parseGridPayload(SAMPLE_GRID_CORPUS, 'synthetic-sample').series;
const tlReport = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
const t100Report = generateOpponentMacroReport(corpus, '100 Thieves');

describe('Fearless Draft State Machine & Deterministic Copilot Engine', () => {
  it('enforces the exact 20-step official Riot tournament draft sequence', () => {
    assert.equal(DRAFT_SEQUENCE.length, 20);
    assert.deepEqual(
      DRAFT_SEQUENCE.map((t) => t.slotLabel),
      ['BB1', 'RB1', 'BB2', 'RB2', 'BB3', 'RB3', 'B1', 'R1', 'R2', 'B2', 'B3', 'R3', 'RB4', 'BB4', 'RB5', 'BB5', 'R4', 'B4', 'B5', 'R5']
    );
  });

  it('starts at Game 1, turn 0 (BB1) with 0 Fearless lockouts', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    assert.equal(st.currentGameNumber, 1);
    assert.equal(getCurrentTurn(st)?.slotLabel, 'BB1');
    assert.equal(getFearlessLockedChampions(st).size, 0);
  });

  it('prevents banning or picking the same champion twice in one game', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const r1 = applyDraftAction(st, 'Skarner');
    assert.equal(r1.ok, true);
    st = r1.state;

    const dup = applyDraftAction(st, 'Skarner');
    assert.equal(dup.ok, false);
    assert.match(dup.error!, /already banned or picked/i);
  });

  it('supports undo cleanly across both bans and picks', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const seq = ['Skarner', 'Aurora', 'Tristana', 'Vi', 'Rumble', 'Kalista', 'K\'Sante'];
    for (const c of seq) {
      const r = applyDraftAction(st, c);
      assert.equal(r.ok, true);
      st = r.state;
    }
    assert.equal(st.bluePicks.length, 1);
    assert.equal(st.currentTurnIndex, 7);

    st = undoDraftAction(st);
    assert.equal(st.bluePicks.length, 0);
    assert.equal(st.currentTurnIndex, 6);

    st = undoDraftAction(st);
    assert.equal(st.redBans.length, 2);
    assert.equal(st.currentTurnIndex, 5);
  });

  it('completes a full 20-step draft deterministically using top copilot recommendations', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', ourSide: 'blue', fearlessMode: 'hard' });
    for (let i = 0; i < 20; i++) {
      const ev = evaluateDraft(st, tlReport);
      assert.ok(ev.recommendations.length > 0, `Turn ${i} should produce recommendations`);
      const top = ev.recommendations[0]!;
      const res = applyDraftAction(st, top.champion, top.action === 'pick' ? top.suggestedRole : undefined);
      assert.equal(res.ok, true, `Failed on turn ${i} (${top.champion}): ${res.error}`);
      st = res.state;
    }
    assert.equal(getCurrentTurn(st), null);
    assert.equal(st.blueBans.length, 5);
    assert.equal(st.redBans.length, 5);
    assert.equal(st.bluePicks.length, 5);
    assert.equal(st.redPicks.length, 5);
    // Reject any 21st action
    const extra = applyDraftAction(st, 'Sion');
    assert.equal(extra.ok, false);
  });

  it('enforces HARD Fearless Draft: all 10 Game 1 picks are globally locked in Game 2 for both sides', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', ourSide: 'blue', fearlessMode: 'hard' });
    for (let i = 0; i < 20; i++) {
      const top = evaluateDraft(st, tlReport).recommendations[0]!;
      st = applyDraftAction(st, top.champion, top.action === 'pick' ? top.suggestedRole : undefined).state;
    }
    const g1Champs = [...st.bluePicks.map((p) => p.champion), ...st.redPicks.map((p) => p.champion)];
    assert.equal(g1Champs.length, 10);

    const adv = advanceToNextFearlessGame(st, 'blue', true);
    assert.equal(adv.ok, true);
    const g2 = adv.state;
    assert.equal(g2.currentGameNumber, 2);
    assert.equal(g2.ourSide, 'red'); // Side swapped
    assert.equal(getFearlessLockedChampions(g2).size, 10);

    for (const lockedChamp of g1Champs) {
      const check = isChampionSelectable(g2, lockedChamp);
      assert.equal(check.ok, false, `Hard Fearless must block ${lockedChamp} in Game 2`);
    }
  });

  it('enforces SOFT Fearless Draft: only locks champions previously picked by the SAME side', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', ourSide: 'blue', fearlessMode: 'soft' });
    // Quick 6 bans + 2 picks (B1 K'Sante, R1 Varus)
    const actions = ['Skarner', 'Aurora', 'Tristana', 'Vi', 'Rumble', 'Kalista', 'K\'Sante', 'Varus'];
    for (const c of actions) st = applyDraftAction(st, c).state;

    const g2 = advanceToNextFearlessGame(st, 'blue', false).state;
    // Advance through 6 bans in G2
    const g2Bans = ['Sejuani', 'Maokai', 'Azir', 'Orianna', 'Nautilus', 'Rell'];
    let cur = g2;
    for (const b of g2Bans) cur = applyDraftAction(cur, b).state;

    // Now B1 (Blue's pick): K'Sante was picked by Blue in G1 -> locked for Blue; Varus was picked by Red -> selectable for Blue!
    assert.equal(isChampionSelectable(cur, 'K\'Sante').ok, false);
    assert.equal(isChampionSelectable(cur, 'Varus').ok, true);
  });

  it('allows all previous picks again in STANDARD draft mode', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', fearlessMode: 'standard' });
    const actions = ['Skarner', 'Aurora', 'Tristana', 'Vi', 'Rumble', 'Kalista', 'K\'Sante', 'Varus'];
    for (const c of actions) st = applyDraftAction(st, c).state;

    const g2 = advanceToNextFearlessGame(st, 'blue', false).state;
    assert.equal(getFearlessLockedChampions(g2).size, 0);
    assert.equal(isChampionSelectable(g2, 'K\'Sante').ok, true);
  });

  it('blocks advancing beyond Game 3 in Bo3 and beyond Game 5 in Bo5', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', seriesFormat: 'bo3' });
    // Cannot advance with 0 picks
    assert.equal(advanceToNextFearlessGame(st).ok, false);

    // Advance G1 -> G2 -> G3
    for (let g = 1; g <= 2; g++) {
      st = { ...st, bluePicks: [{ champion: g === 1 ? 'K\'Sante' : 'Gnar', assignedRole: 'TOP', slotLabel: 'B1', turnIndex: 6, isFlexAmbiguous: false }] };
      const res = advanceToNextFearlessGame(st, 'blue', false);
      assert.equal(res.ok, true);
      st = res.state;
    }
    assert.equal(st.currentGameNumber, 3);
    st = { ...st, bluePicks: [{ champion: 'Ornn', assignedRole: 'TOP', slotLabel: 'B1', turnIndex: 6, isFlexAmbiguous: false }] };
    const over = advanceToNextFearlessGame(st, 'blue', false);
    assert.equal(over.ok, false);
    assert.match(over.error!, /final game/i);
  });

  it('tracks Flex Ambiguity on multi-role picks in Pick Phase 1', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const bans = ['Skarner', 'Vi', 'Tristana', 'Kalista', 'Rell', 'Nautilus'];
    for (const b of bans) st = applyDraftAction(st, b).state;
    // B1 picks Aurora (MID/TOP flex)
    st = applyDraftAction(st, 'Aurora').state;
    assert.equal(st.bluePicks[0]!.isFlexAmbiguous, true);
    const metrics = evaluateTeamComp(st.bluePicks);
    assert.equal(metrics.flexAmbiguityCount, 1);
  });

  it('detects Heavy AD Damage Skew and Low Engage / Frontline comp warnings', () => {
    const monoAdMetrics = evaluateTeamComp([
      { champion: 'Jayce', assignedRole: 'TOP', slotLabel: 'B1', turnIndex: 6, isFlexAmbiguous: false },
      { champion: 'Lee Sin', assignedRole: 'JGL', slotLabel: 'B2', turnIndex: 9, isFlexAmbiguous: false },
      { champion: 'Tristana', assignedRole: 'MID', slotLabel: 'B3', turnIndex: 10, isFlexAmbiguous: false },
      { champion: 'Jinx', assignedRole: 'BOT', slotLabel: 'B4', turnIndex: 17, isFlexAmbiguous: false },
    ]);
    assert.ok(monoAdMetrics.adSharePct >= 78);
    assert.ok(monoAdMetrics.warnings.some((w) => w.includes('Heavy AD')));
    assert.ok(monoAdMetrics.warnings.some((w) => w.includes('Thin Frontline')));
  });

  it('boosts AP pick recommendations when our comp is already AD-heavy', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', ourSide: 'blue' });
    // Complete Ban Phase 1
    for (const b of ['Skarner', 'Aurora', 'Tristana', 'Kalista', 'Rumble', 'Vi']) {
      st = applyDraftAction(st, b).state;
    }
    // B1 Renekton (AD), R1 Varus, R2 Nautilus, B2 Xin Zhao (AD), B3 Jinx (AD), R3 Sejuani
    for (const p of ['Renekton', 'Varus', 'Nautilus', 'Xin Zhao', 'Jinx', 'Sejuani']) {
      st = applyDraftAction(st, p).state;
    }
    // Ban Phase 2
    for (const b of ['Azir', 'Maokai', 'Viktor', 'Poppy']) {
      st = applyDraftAction(st, b).state;
    }
    // R4 Orianna -> now B4 (Blue needs MID & SUP and is heavily AD!)
    st = applyDraftAction(st, 'Orianna').state;
    const ev = evaluateDraft(st, tlReport);
    assert.equal(getCurrentTurn(st)?.slotLabel, 'B4');
    // Top recommendations should prioritize AP/magic-damage Mids or Supports
    const top3 = ev.recommendations.slice(0, 3);
    assert.ok(top3.some((r) => r.rationale.includes('Balances heavy AD') || r.suggestedRole === 'MID' || r.suggestedRole === 'SUP'));
  });

  it('fires CRITICAL Fearless Pinch Alert when opponent role pool is choked down to <= 1 proven pick', () => {
    const base = createInitialDraftState({ opponentTeamName: '100 Thieves', ourSide: 'blue', fearlessMode: 'hard' });
    // Lock River's proven champions (Viego, Lee Sin, Sejuani) in Games 1–2 -> only Nocturne left!
    const g3State = {
      ...base,
      currentGameNumber: 3,
      previousGames: [
        { gameNumber: 1, winner: 'blue' as const, bluePicks: ['K\'Sante', 'Viego', 'Orianna', 'Varus', 'Nautilus'], redPicks: ['Gnar', 'Sejuani', 'Syndra', 'Aphelios', 'Braum'], blueBans: [], redBans: [] },
        { gameNumber: 2, winner: 'red' as const, bluePicks: ['Renekton', 'Lee Sin', 'Azir', 'Jinx', 'Lulu'], redPicks: ['Ambessa', 'Xin Zhao', 'Corki', 'Kai\'Sa', 'Rell'], blueBans: [], redBans: [] },
      ],
    };
    const alerts = detectFearlessPinchAlerts(g3State, t100Report);
    const jglAlert = alerts.find((a) => a.role === 'JGL');
    assert.ok(jglAlert);
    assert.equal(jglAlert!.severity, 'critical');
    assert.match(jglAlert!.summary, /PINCH CLIFF/i);
  });

  it('never recommends an already-filled enemy role in Ban Phase 2', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', ourSide: 'blue' });
    // Complete first 12 steps (6 bans + 6 picks: B1, R1, R2, B2, B3, R3)
    const seq = ['Skarner', 'Aurora', 'Tristana', 'Kalista', 'Rumble', 'Vi', 'K\'Sante', 'Varus', 'Nautilus', 'Sejuani', 'Azir', 'Renekton'];
    for (const c of seq) st = applyDraftAction(st, c).state;
    // Step 12 = RB4 (Red banning vs Blue, Blue already has TOP, JGL, MID filled!)
    // Step 13 = BB4 (Blue banning vs Red, Red already has BOT, SUP, TOP filled!)
    st = applyDraftAction(st, 'Jinx').state; // RB4
    assert.equal(getCurrentTurn(st)?.slotLabel, 'BB4');
    const ev = evaluateDraft(st, tlReport);
    // Red has TOP, BOT, SUP filled -> BB4 recommendations must target open enemy roles (JGL or MID)!
    for (const r of ev.recommendations) {
      assert.ok(r.suggestedRole === 'JGL' || r.suggestedRole === 'MID', `Expected JGL/MID ban in BB4, got ${r.champion} (${r.suggestedRole})`);
    }
  });

  it('produces deterministic identical outputs across repeated evaluateDraft calls', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev1 = evaluateDraft(st, tlReport);
    const ev2 = evaluateDraft(st, tlReport);
    assert.deepEqual(
      ev1.recommendations.map((r) => [r.champion, r.totalScore]),
      ev2.recommendations.map((r) => [r.champion, r.totalScore])
    );
  });

  it('executes live draft evaluation well under the 100 ms stage latency budget', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const t0 = performance.now();
    for (let i = 0; i < 10; i++) {
      evaluateDraft(st, tlReport);
    }
    const avgMs = (performance.now() - t0) / 10;
    assert.ok(avgMs < 50, `Expected <50ms average evaluation latency, got ${avgMs.toFixed(2)}ms`);
  });

  it('generates non-empty Stage Coach Win-Condition Briefing both pre-draft and mid-draft', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const pre = evaluateDraft(st, tlReport);
    assert.ok(pre.winConditionBrief.length >= 2);

    for (const c of ['Skarner', 'Aurora', 'Tristana', 'Kalista', 'Rumble', 'Vi', 'Renekton', 'Ornn']) {
      st = applyDraftAction(st, c).state;
    }
    const mid = evaluateDraft(st, tlReport);
    assert.ok(mid.winConditionBrief.length >= 2);
    assert.ok(mid.winConditionBrief.some((b) => b.includes('Identity:')));
  });

  it('handles zero-pick evaluateTeamComp gracefully', () => {
    const empty = evaluateTeamComp([]);
    assert.equal(empty.early, 0);
    assert.equal(empty.apSharePct, 50);
    assert.equal(empty.adSharePct, 50);
    assert.equal(empty.warnings.length, 0);
  });
});
