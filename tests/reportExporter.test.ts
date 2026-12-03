import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_GRID_CORPUS } from '../src/data/sampleGridCorpus.ts';
import { parseGridPayload } from '../src/engine/gridAdapter.ts';
import { generateOpponentMacroReport } from '../src/engine/macroScouting.ts';
import { applyDraftAction, createInitialDraftState, evaluateDraft } from '../src/engine/draftEngine.ts';
import { escapeHtml, generateCoachHtmlReport, generateCoachMarkdownReport } from '../src/engine/reportExporter.ts';

const corpus = parseGridPayload(SAMPLE_GRID_CORPUS, 'synthetic-sample').series;
const tlReport = generateOpponentMacroReport(corpus, 'Team Liquid Honda');

describe('Coach Match-Prep Dossier Exporter (Markdown & Printable HTML)', () => {
  it('generates complete Markdown report containing all 4 coaching sections', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', ourSide: 'blue', fearlessMode: 'hard' });
    const ev = evaluateDraft(st, tlReport);
    const md = generateCoachMarkdownReport(tlReport, st, ev);

    assert.match(md, /# MacroDraft Pro — Coach Match-Prep Dossier/);
    assert.match(md, /## 1\. Executive Macro Profile — Team Liquid Honda/);
    assert.match(md, /## 2\. Priority Ban Targets/);
    assert.match(md, /## 3\. Player Fearless Resilience/);
    assert.match(md, /## 4\. Live Draft War Room State/);
  });

  it('transparently labels Synthetic Sample Corpus provenance in Markdown export', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev = evaluateDraft(st, tlReport);
    const md = generateCoachMarkdownReport(tlReport, st, ev);
    assert.match(md, /SYNTHETIC SAMPLE CORPUS/);
  });

  it('includes active draft bans and picks in Markdown export', () => {
    let st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    for (const c of ['Skarner', 'Aurora', 'Tristana', 'Vi', 'Rumble', 'Kalista', 'K\'Sante']) {
      st = applyDraftAction(st, c).state;
    }
    const ev = evaluateDraft(st, tlReport);
    const md = generateCoachMarkdownReport(tlReport, st, ev);
    assert.match(md, /Blue Bans:.*Skarner/);
    assert.match(md, /Blue Picks:.*K'Sante \(TOP\)/);
  });

  it('generates valid self-contained printable HTML document with @media print styles', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev = evaluateDraft(st, tlReport);
    const html = generateCoachHtmlReport(tlReport, st, ev);
    assert.match(html, /^<!DOCTYPE html>/);
    assert.match(html, /@media print/);
    assert.match(html, /Team Liquid Honda/);
    assert.match(html, /Actionable Macro Exploits/);
  });

  it('escapes HTML special characters in team names to prevent XSS injection', () => {
    const maliciousName = '<script>alert("xss")</script> & "Team"';
    assert.equal(escapeHtml(maliciousName), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &quot;Team&quot;');

    const xssReport = { ...tlReport, teamName: maliciousName };
    const st = createInitialDraftState({ opponentTeamName: maliciousName });
    const ev = evaluateDraft(st, xssReport);
    const html = generateCoachHtmlReport(xssReport, st, ev);
    assert.equal(html.includes('<script>'), false);
    assert.ok(html.includes('&lt;script&gt;'));
  });

  it('reflects Fearless locked champions in both Markdown and HTML reports', () => {
    const st = {
      ...createInitialDraftState({ opponentTeamName: 'Team Liquid Honda', fearlessMode: 'hard' }),
      currentGameNumber: 2,
      previousGames: [
        { gameNumber: 1, winner: 'blue' as const, bluePicks: ['K\'Sante', 'Sejuani'], redPicks: ['Varus', 'Nautilus'], blueBans: [], redBans: [] },
      ],
    };
    const ev = evaluateDraft(st, tlReport);
    const md = generateCoachMarkdownReport(tlReport, st, ev);
    const html = generateCoachHtmlReport(tlReport, st, ev);
    assert.match(md, /Fearless Locked Champions \(4\):.*K'Sante/);
    assert.match(html, /Fearless Locked \(4\):.*Sejuani/);
  });

  it('labels live GRID API origin accurately when dataOrigin is grid-live-api', () => {
    const liveReport = { ...tlReport, dataOrigin: 'grid-live-api' as const };
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev = evaluateDraft(st, liveReport);
    const md = generateCoachMarkdownReport(liveReport, st, ev);
    assert.match(md, /LIVE GRID OPEN ACCESS API/);
  });

  it('labels uploaded GRID JSON origin accurately when dataOrigin is grid-json-upload', () => {
    const upReport = { ...tlReport, dataOrigin: 'grid-json-upload' as const };
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev = evaluateDraft(st, upReport);
    const html = generateCoachHtmlReport(upReport, st, ev);
    assert.match(html, /IMPORTED GRID SERIES STATE JSON/);
  });

  it('includes top 5 deterministic recommendations with scores in Markdown export', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev = evaluateDraft(st, tlReport);
    const md = generateCoachMarkdownReport(tlReport, st, ev);
    assert.match(md, /1\. \*\*BAN /);
    assert.match(md, /5\. \*\*BAN /);
  });

  it('formats positive and negative gold differentials cleanly in HTML export', () => {
    const st = createInitialDraftState({ opponentTeamName: 'Team Liquid Honda' });
    const ev = evaluateDraft(st, tlReport);
    const html = generateCoachHtmlReport(tlReport, st, ev);
    assert.match(html, /[+-]\d+g/);
  });
});
