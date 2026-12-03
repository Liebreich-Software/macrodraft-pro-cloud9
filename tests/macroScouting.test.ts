import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_GRID_CORPUS } from '../src/data/sampleGridCorpus.ts';
import { parseGridPayload } from '../src/engine/gridAdapter.ts';
import { generateOpponentMacroReport, listTeams } from '../src/engine/macroScouting.ts';

const corpus = parseGridPayload(SAMPLE_GRID_CORPUS, 'synthetic-sample').series;

describe('Opponent Macro Scouting Engine', () => {
  it('lists all 5 teams present in the 12-series corpus', () => {
    const teams = listTeams(corpus);
    assert.equal(teams.length, 5);
    assert.ok(teams.includes('Cloud9 Kia'));
    assert.ok(teams.includes('Team Liquid Honda'));
    assert.ok(teams.includes('FlyQuest'));
    assert.ok(teams.includes('100 Thieves'));
    assert.ok(teams.includes('Shopify Rebellion'));
  });

  it('computes exact winrate & side-selection Blue-vs-Red delta for Team Liquid Honda', () => {
    const tl = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
    assert.equal(tl.gamesPlayed, 14);
    assert.equal(tl.blueGames + tl.redGames, tl.gamesPlayed);
    assert.ok(tl.sideWinDelta > 15, `Expected strong Blue bias for TL, got ${tl.sideWinDelta}`);
    assert.equal(tl.recommendedSideForUs, 'blue');
    assert.match(tl.sideSelectionReason, /BLUE SIDE/i);
  });

  it('detects Team Liquid Voidgrubs & Top-River macro dominance', () => {
    const tl = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
    assert.ok(tl.avgVoidgrubs >= 4.0, `Expected avgVoidgrubs >= 4.0, got ${tl.avgVoidgrubs}`);
    assert.ok(tl.grubMajorityRate >= 55);
    assert.ok(tl.jungleProximity.grubRiver >= 80);
    assert.ok(tl.macroIdentityTags.some((t) => t.includes('Voidgrubs')));
  });

  it('detects FlyQuest aggressive enemy-jungle invade identity & high setup lead', () => {
    const fly = generateOpponentMacroReport(corpus, 'FlyQuest');
    assert.ok(fly.gamesPlayed >= 10);
    assert.ok(fly.winRate >= 70);
    assert.ok(fly.jungleProximity.enemyJungle >= 80);
    assert.ok(fly.avgObjectiveSetupLeadSec >= 50);
    assert.ok(fly.macroIdentityTags.some((t) => t.includes('Counter-Jungling')));
  });

  it('detects 100 Thieves slow early gold curve (@10 negative) & Bot/Dragon Soul priority', () => {
    const t100 = generateOpponentMacroReport(corpus, '100 Thieves');
    assert.ok(t100.goldCurve.at10 < -500, `Expected negative @10 gold diff, got ${t100.goldCurve.at10}`);
    assert.ok(t100.jungleProximity.drakeRiver >= 80);
    assert.ok(t100.dragonSoulRate >= 40);
    assert.ok(t100.macroIdentityTags.some((t) => t.includes('Dragon Soul')));
  });

  it('detects Shopify Rebellion early-game spike (+@10) with post-20m collapse & low vision', () => {
    const sr = generateOpponentMacroReport(corpus, 'Shopify Rebellion');
    assert.ok(sr.goldCurve.at10 > 500, `Expected positive @10 gold diff for SR, got ${sr.goldCurve.at10}`);
    assert.ok(sr.goldCurve.end < 0, `Expected negative End gold diff for SR, got ${sr.goldCurve.end}`);
    assert.ok(sr.avgObjectiveSetupLeadSec <= 40);
    assert.ok(sr.avgVisionScorePerMin <= 3.35);
    assert.ok(sr.macroIdentityTags.some((t) => t.includes('Falloff')));
    assert.ok(sr.macroIdentityTags.some((t) => t.includes('Vision Leak')));
  });

  it('ranks opponent priority ban targets deterministically in descending threatScore order', () => {
    const tl = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
    assert.ok(tl.topBanTargets.length >= 5);
    for (let i = 1; i < tl.topBanTargets.length; i++) {
      assert.ok(tl.topBanTargets[i - 1]!.threatScore >= tl.topBanTargets[i]!.threatScore);
    }
    // Skarner & Tristana are heavily respect-banned against TL in the corpus
    const topNames = tl.topBanTargets.slice(0, 5).map((b) => b.champion);
    assert.ok(topNames.includes('Skarner') || topNames.includes('Tristana') || topNames.includes('Corki'));
  });

  it('includes heavily respect-banned champions even when 0 games played through ban phase', () => {
    const fly = generateOpponentMacroReport(corpus, 'FlyQuest');
    const zyra = fly.topBanTargets.find((b) => b.champion === 'Zyra');
    assert.ok(zyra, 'Expected Zyra to appear in FlyQuest topBanTargets from repeated respect bans');
    assert.ok(zyra!.bannedAgainstCount >= 6);
  });

  it('builds 5-role player scouting profiles with valid gold shares summing near 100%', () => {
    const tl = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
    assert.equal(tl.players.length, 5);
    assert.deepEqual(tl.players.map((p) => p.role), ['TOP', 'JGL', 'MID', 'BOT', 'SUP']);
    const goldShareSum = tl.players.reduce((s, p) => s + p.goldSharePct, 0);
    assert.ok(goldShareSum >= 98 && goldShareSum <= 102, `Expected gold share sum ~100%, got ${goldShareSum}`);
  });

  it('flags Fearless Pool Pinch alert on narrow champion pools (100 Thieves Jungle/Mid)', () => {
    const t100 = generateOpponentMacroReport(corpus, '100 Thieves');
    const pinched = t100.players.filter((p) => p.pinchAlert !== null);
    assert.ok(pinched.length >= 2, 'Expected >=2 narrow-pool pinch alerts for 100 Thieves');
  });

  it('produces side-split gold curves matching overall sign consistency', () => {
    const tl = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
    assert.ok(tl.blueGoldCurve.end > tl.redGoldCurve.end, 'TL Blue-side end gold diff should exceed Red-side');
  });

  it('handles case-insensitive team lookup cleanly', () => {
    const lower = generateOpponentMacroReport(corpus, 'team liquid honda');
    const canonical = generateOpponentMacroReport(corpus, 'Team Liquid Honda');
    assert.equal(lower.gamesPlayed, canonical.gamesPlayed);
    assert.equal(lower.winRate, canonical.winRate);
  });

  it('returns safe zeroed report for an unknown team without throwing or NaN', () => {
    const ghost = generateOpponentMacroReport(corpus, 'Nonexistent Esports Org');
    assert.equal(ghost.gamesPlayed, 0);
    assert.equal(ghost.winRate, 0);
    assert.equal(Number.isNaN(ghost.avgVoidgrubs), false);
    assert.equal(Number.isNaN(ghost.goldCurve.at15), false);
    assert.equal(ghost.players.length, 0);
  });

  it('generates at least 2 concrete coach exploits per scouted opponent', () => {
    for (const opp of ['Team Liquid Honda', 'FlyQuest', '100 Thieves', 'Shopify Rebellion']) {
      const rep = generateOpponentMacroReport(corpus, opp);
      assert.ok(rep.coachExploits.length >= 2, `Expected >=2 exploits for ${opp}`);
    }
  });
});
