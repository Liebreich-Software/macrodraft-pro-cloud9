import type { DraftEvaluation, DraftState, OpponentMacroReport } from '../types.ts';
import { getFearlessLockedChampions } from './draftEngine.ts';

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function originLabel(origin: OpponentMacroReport['dataOrigin']): string {
  if (origin === 'grid-live-api') return 'LIVE GRID OPEN ACCESS API';
  if (origin === 'grid-json-upload') return 'IMPORTED GRID SERIES STATE JSON';
  return 'SYNTHETIC SAMPLE CORPUS (GRID Series State Schema Demo)';
}

/**
 * Exports a stage-ready Markdown Coach Match-Prep Dossier.
 */
export function generateCoachMarkdownReport(
  report: OpponentMacroReport,
  draftState: DraftState,
  evaluation: DraftEvaluation
): string {
  const locked = [...getFearlessLockedChampions(draftState)];
  const lines: string[] = [
    `# MacroDraft Pro — Coach Match-Prep Dossier`,
    ``,
    `- **Matchup:** ${draftState.ourTeamName} (${draftState.ourSide.toUpperCase()}) vs **${report.teamName}**`,
    `- **Series Format:** ${draftState.seriesFormat.toUpperCase()} · **Fearless Mode:** ${draftState.fearlessMode.toUpperCase()} (Game ${draftState.currentGameNumber})`,
    `- **Data Provenance:** ${originLabel(report.dataOrigin)} (${report.seriesCount} series / ${report.gamesPlayed} games)`,
    `- **Generated:** ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`,
    ``,
    `## 1. Executive Macro Profile — ${report.teamName}`,
    ``,
    `| Metric | Value | Coaching Note |`,
    `|---|---|---|`,
    `| Overall Record | ${report.wins}W–${report.gamesPlayed - report.wins}L (${report.winRate}%) | Avg duration ${report.avgDurationMinutes} min |`,
    `| Blue vs Red Winrate | ${report.blueWinRate}% Blue (${report.blueGames}G) vs ${report.redWinRate}% Red (${report.redGames}G) | Delta: ${report.sideWinDelta >= 0 ? '+' : ''}${report.sideWinDelta}pp |`,
    `| Recommended Side For Us | **${report.recommendedSideForUs.toUpperCase()} SIDE** | ${report.sideSelectionReason} |`,
    `| Gold Curve (@10 / @15 / @20 / End) | ${report.goldCurve.at10}g / ${report.goldCurve.at15}g / ${report.goldCurve.at20}g / ${report.goldCurve.end}g | Blue @15: ${report.blueGoldCurve.at15}g · Red @15: ${report.redGoldCurve.at15}g |`,
    `| Early Objectives | FB ${report.firstBloodRate}% · FT ${report.firstTowerRate}% · Herald ${report.heraldRate}% | Avg Voidgrubs: ${report.avgVoidgrubs} (${report.grubMajorityRate}% >=4) |`,
    `| Dragon & Baron Control | 1st Drake ${report.firstDragonRate}% · Soul ${report.dragonSoulRate}% · Barons ${report.avgBarons}/G | Setup lead: ${report.avgObjectiveSetupLeadSec}s · Vision: ${report.avgVisionScorePerMin}/m |`,
    ``,
    `### Key Macro Exploits`,
    ...report.coachExploits.map((e) => `- ${e}`),
    ``,
    `## 2. Priority Ban Targets & Champion Pool Threat Matrix`,
    ``,
    `| Rank | Champion | Role | Threat | Record | Banned vs Them | Flex | Notes |`,
    `|---|---|---|---|---|---|---|---|`,
    ...report.topBanTargets.map(
      (b, i) =>
        `| ${i + 1} | **${b.champion}** | ${b.role} | ${b.threatScore}/100 | ${b.games > 0 ? `${b.winRate}% (${b.games}G)` : 'Respect-Banned'} | ${b.bannedAgainstCount}/${report.gamesPlayed}G | ${b.flexCount}x | ${b.reason} |`
    ),
    ``,
    `## 3. Player Fearless Resilience & Pool Pinch Analysis`,
    ``,
    `| Role | Player | Unique Champs | KDA | CS/m | Fearless Score | Pinch Alert |`,
    `|---|---|---|---|---|---|---|`,
    ...report.players.map(
      (p) =>
        `| ${p.role} | **${p.playerName}** | ${p.uniqueChampions} | ${p.kda} | ${p.avgCsPerMin} | ${p.fearlessResilienceScore}/100 | ${p.pinchAlert ?? 'Deep pool'} |`
    ),
    ``,
    `## 4. Live Draft War Room State (Game ${draftState.currentGameNumber})`,
    ``,
    `- **Blue Bans:** ${draftState.blueBans.join(', ') || 'None'}`,
    `- **Red Bans:** ${draftState.redBans.join(', ') || 'None'}`,
    `- **Blue Picks:** ${draftState.bluePicks.map((p) => `${p.champion} (${p.assignedRole})`).join(', ') || 'None'}`,
    `- **Red Picks:** ${draftState.redPicks.map((p) => `${p.champion} (${p.assignedRole})`).join(', ') || 'None'}`,
    `- **Fearless Locked Champions (${locked.length}):** ${locked.join(', ') || 'None (Game 1)'}`,
    ``,
    `### Stage Coach Win-Condition Briefing`,
    ...evaluation.winConditionBrief.map((w) => `- ${w}`),
    ``,
    `### Top Deterministic Engine Recommendations (${evaluation.computationTimeMs} ms)`,
    ...evaluation.recommendations.slice(0, 5).map(
      (r, idx) =>
        `${idx + 1}. **${r.action.toUpperCase()} ${r.champion}** (${r.suggestedRole}) — Score **${r.totalScore}/100**: ${r.rationale}`
    ),
    ``,
    `---`,
    `*Generated deterministically by MacroDraft Pro (Cloud9 × JetBrains Hackathon 2026).*`,
  ];

  return lines.join('\n');
}

/**
 * Exports a self-contained, print-ready HTML Coach Match-Prep Briefing.
 */
export function generateCoachHtmlReport(
  report: OpponentMacroReport,
  draftState: DraftState,
  evaluation: DraftEvaluation
): string {
  const locked = [...getFearlessLockedChampions(draftState)];
  const fmtGold = (n: number) => `${n >= 0 ? '+' : ''}${n}g`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MacroDraft Pro — Coach Briefing vs ${escapeHtml(report.teamName)}</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 28px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #00aeef; padding-bottom: 14px; margin-bottom: 20px; }
    .brand { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #0284c7; }
    h1 { margin: 4px 0 6px; font-size: 24px; }
    .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; background: #e0f2fe; color: #0369a1; }
    .badge.warn { background: #fef3c7; color: #92400e; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .kpi-label { font-size: 11px; text-transform: uppercase; color: #475569; font-weight: 600; }
    .kpi-val { font-size: 20px; font-weight: 800; margin-top: 4px; }
    h2 { font-size: 16px; margin: 22px 0 10px; border-left: 4px solid #00aeef; padding-left: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 14px; }
    th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; }
    ul { margin: 8px 0; padding-left: 20px; }
    li { margin-bottom: 5px; font-size: 13.5px; }
    .footer { margin-top: 28px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }
    @media print { body { padding: 12px; } .grid { break-inside: avoid; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MacroDraft Pro · Cloud9 LoL Stage Briefing</div>
      <h1>${escapeHtml(draftState.ourTeamName)} (${escapeHtml(draftState.ourSide.toUpperCase())}) vs ${escapeHtml(report.teamName)}</h1>
      <div>
        <span class="badge">${escapeHtml(draftState.seriesFormat.toUpperCase())} · ${escapeHtml(draftState.fearlessMode.toUpperCase())} FEARLESS · GAME ${draftState.currentGameNumber}</span>
        <span class="badge warn">${escapeHtml(originLabel(report.dataOrigin))}</span>
      </div>
    </div>
    <div style="text-align:right;font-size:12px;color:#475569;">
      <div><strong>Sample Size:</strong> ${report.seriesCount} Series / ${report.gamesPlayed} Games</div>
      <div><strong>Side Call:</strong> ${escapeHtml(report.recommendedSideForUs.toUpperCase())} SIDE</div>
    </div>
  </div>

  <div class="grid">
    <div class="kpi"><div class="kpi-label">Opponent Winrate</div><div class="kpi-val">${report.winRate}%</div><div>Blue ${report.blueWinRate}% · Red ${report.redWinRate}%</div></div>
    <div class="kpi"><div class="kpi-label">Gold Diff @10 / @15 / @20</div><div class="kpi-val">${fmtGold(report.goldCurve.at15)}</div><div>@10 ${fmtGold(report.goldCurve.at10)} · @20 ${fmtGold(report.goldCurve.at20)}</div></div>
    <div class="kpi"><div class="kpi-label">Voidgrubs &amp; Herald</div><div class="kpi-val">${report.avgVoidgrubs} / G</div><div>Grub Maj ${report.grubMajorityRate}% · Herald ${report.heraldRate}%</div></div>
    <div class="kpi"><div class="kpi-label">Setup Lead &amp; Vision</div><div class="kpi-val">${report.avgObjectiveSetupLeadSec}s</div><div>Vision ${report.avgVisionScorePerMin}/m · Soul ${report.dragonSoulRate}%</div></div>
  </div>

  <h2>Actionable Macro Exploits</h2>
  <ul>
    ${report.coachExploits.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
  </ul>

  <h2>Top Priority Ban Targets</h2>
  <table>
    <thead><tr><th>#</th><th>Champion</th><th>Role</th><th>Threat</th><th>Stage Record</th><th>Banned vs Them</th><th>Reason</th></tr></thead>
    <tbody>
      ${report.topBanTargets
        .slice(0, 6)
        .map(
          (b, i) =>
            `<tr><td>${i + 1}</td><td><strong>${escapeHtml(b.champion)}</strong></td><td>${escapeHtml(b.role)}</td><td>${b.threatScore}/100</td><td>${b.games > 0 ? `${b.winRate}% (${b.games}G)` : 'Respect-Banned'}</td><td>${b.bannedAgainstCount}/${report.gamesPlayed}G</td><td>${escapeHtml(b.reason)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>Live Draft &amp; Stage Win-Condition Brief (Game ${draftState.currentGameNumber})</h2>
  <p style="font-size:13px;">
    <strong>Blue Picks:</strong> ${escapeHtml(draftState.bluePicks.map((p) => `${p.champion} (${p.assignedRole})`).join(', ') || 'None')} &nbsp;|&nbsp;
    <strong>Red Picks:</strong> ${escapeHtml(draftState.redPicks.map((p) => `${p.champion} (${p.assignedRole})`).join(', ') || 'None')}<br/>
    <strong>Fearless Locked (${locked.length}):</strong> ${escapeHtml(locked.join(', ') || 'None')}
  </p>
  <ul>
    ${evaluation.winConditionBrief.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
  </ul>

  <div class="footer">MacroDraft Pro · Deterministic Coaching Analytics Engine · Open-Source Apache-2.0</div>
</body>
</html>`;
}
