import type { OpponentMacroReport, TeamCompMetrics, ZoneProximity } from '../types.ts';
import { escapeHtml } from '../engine/reportExporter.ts';

/**
 * Deterministic SVG Gold-Diff Progression Chart (@10 / @15 / @20 / End)
 * Compares Overall (Cloud9 Cyan), Blue Side (Sky), and Red Side (Rose).
 */
export function renderGoldCurveSvg(report: OpponentMacroReport): string {
  const w = 520;
  const h = 220;
  const padL = 54;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const series = [
    { label: 'Overall', color: '#00AEEF', dash: '', pts: [report.goldCurve.at10, report.goldCurve.at15, report.goldCurve.at20, report.goldCurve.end] },
    { label: 'Blue Side', color: '#38BDF8', dash: '5 4', pts: [report.blueGoldCurve.at10, report.blueGoldCurve.at15, report.blueGoldCurve.at20, report.blueGoldCurve.end] },
    { label: 'Red Side', color: '#F43F5E', dash: '5 4', pts: [report.redGoldCurve.at10, report.redGoldCurve.at15, report.redGoldCurve.at20, report.redGoldCurve.end] },
  ];

  const allVals = series.flatMap((s) => s.pts);
  const maxAbs = Math.max(2500, ...allVals.map((v) => Math.abs(v)));
  const bound = Math.ceil(maxAbs / 1000) * 1000;

  const xLabels = ['@10m', '@15m', '@20m', 'End'];
  const xPos = (i: number) => padL + (i / 3) * plotW;
  const yPos = (val: number) => padT + ((bound - val) / (2 * bound)) * plotH;
  const zeroY = yPos(0);

  const gridLines = [-bound, -bound / 2, 0, bound / 2, bound].map((v) => {
    const y = yPos(v);
    const label = v === 0 ? '0g' : `${v > 0 ? '+' : ''}${(v / 1000).toFixed(1)}k`;
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}"
        stroke="${v === 0 ? '#64748B' : '#1E293B'}" stroke-width="${v === 0 ? '1.5' : '1'}" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#94A3B8" font-size="11" font-family="ui-monospace, monospace">${label}</text>
    `;
  });

  const xTicks = xLabels.map((lbl, i) => `
    <text x="${xPos(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="600">${lbl}</text>
  `);

  const paths = series.map((s) => {
    const d = s.pts.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(v).toFixed(1)}`).join(' ');
    const dots = s.pts.map((v, i) => `
      <circle cx="${xPos(i).toFixed(1)}" cy="${yPos(v).toFixed(1)}" r="${s.label === 'Overall' ? 4.5 : 3}" fill="${s.color}" stroke="#0B1220" stroke-width="1.5">
        <title>${escapeHtml(s.label)} ${xLabels[i]}: ${v >= 0 ? '+' : ''}${v}g</title>
      </circle>
    `).join('');
    return `
      <path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.label === 'Overall' ? 3 : 1.8}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''} stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    `;
  });

  // Value labels for Overall line
  const overallLabels = series[0]!.pts.map((v, i) => {
    const y = yPos(v) + (v >= 0 ? -9 : 15);
    return `<text x="${xPos(i).toFixed(1)}" y="${Math.max(14, Math.min(h - 24, y)).toFixed(1)}" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace">${v >= 0 ? '+' : ''}${(v / 1000).toFixed(1)}k</text>`;
  });

  return `
  <svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="Gold differential progression curve at 10, 15, 20 minutes and game end">
    <rect x="0" y="0" width="${w}" height="${h}" rx="10" fill="#0B1324" />
    <rect x="${padL}" y="${padT}" width="${plotW}" height="${(zeroY - padT).toFixed(1)}" fill="rgba(0,174,239,0.04)" />
    <rect x="${padL}" y="${zeroY.toFixed(1)}" width="${plotW}" height="${(padT + plotH - zeroY).toFixed(1)}" fill="rgba(244,63,94,0.04)" />
    ${gridLines.join('')}
    ${xTicks.join('')}
    ${paths.join('')}
    ${overallLabels.join('')}
  </svg>`;
}

/**
 * Stylized Summoner's Rift Tactical Vision & Jungle Proximity Heatmap SVG
 */
export function renderRiftHeatmapSvg(prox: ZoneProximity, teamName: string): string {
  const heatColor = (val: number) => {
    if (val >= 80) return { fill: 'rgba(244, 63, 94, 0.58)', stroke: '#FB7185' };
    if (val >= 65) return { fill: 'rgba(245, 158, 11, 0.50)', stroke: '#FBBF24' };
    return { fill: 'rgba(0, 174, 239, 0.36)', stroke: '#38BDF8' };
  };

  const zones: Array<{ key: string; label: string; val: number; cx: number; cy: number; r: number }> = [
    { key: 'top', label: 'TOP LANE', val: prox.topLane, cx: 74, cy: 62, r: 30 },
    { key: 'grub', label: 'GRUBS / BARON', val: prox.grubRiver, cx: 122, cy: 102, r: 32 },
    { key: 'mid', label: 'MID LANE', val: prox.midLane, cx: 162, cy: 150, r: 28 },
    { key: 'invade', label: 'ENEMY JGL', val: prox.enemyJungle, cx: 222, cy: 108, r: 30 },
    { key: 'drake', label: 'DRAKE RIVER', val: prox.drakeRiver, cx: 204, cy: 202, r: 32 },
    { key: 'bot', label: 'BOT LANE', val: prox.botLane, cx: 248, cy: 246, r: 30 },
  ];

  const zoneNodes = zones.map((z) => {
    const c = heatColor(z.val);
    const radius = Math.round(z.r * (0.72 + (z.val / 100) * 0.42));
    return `
      <g>
        <circle cx="${z.cx}" cy="${z.cy}" r="${radius}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2" />
        <text x="${z.cx}" y="${z.cy - 2}" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="800" font-family="ui-monospace, monospace">${z.val}</text>
        <text x="${z.cx}" y="${z.cy + 12}" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-weight="700">${z.label}</text>
      </g>
    `;
  });

  return `
  <svg viewBox="0 0 320 300" class="rift-svg" role="img" aria-label="Summoner's Rift jungle proximity and vision heatmap for ${escapeHtml(teamName)}">
    <rect x="0" y="0" width="320" height="300" rx="12" fill="#09111F" stroke="#1E293B" stroke-width="1.5" />
    <!-- Lanes -->
    <path d="M 38 260 L 38 38 L 282 38" fill="none" stroke="#1E293B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 38 260 L 282 260 L 282 38" fill="none" stroke="#1E293B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 46 252 L 274 46" fill="none" stroke="#1E293B" stroke-width="12" stroke-linecap="round" />
    <!-- River -->
    <path d="M 62 56 Q 160 150 258 244" fill="none" stroke="rgba(56,189,248,0.22)" stroke-width="18" stroke-linecap="round" />
    <!-- Blue & Red Bases -->
    <circle cx="38" cy="260" r="14" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="2" />
    <text x="38" y="264" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="700">BLUE</text>
    <circle cx="282" cy="38" r="14" fill="rgba(244,63,94,0.28)" stroke="#F43F5E" stroke-width="2" />
    <text x="282" y="42" text-anchor="middle" fill="#FECDD3" font-size="9" font-weight="700">RED</text>
    ${zoneNodes.join('')}
  </svg>`;
}

/**
 * Compact Team Comp Metric Bars (Early / Mid / Late / Engage / Frontline / Waveclear + AP/AD split)
 */
export function renderCompMetricsHtml(metrics: TeamCompMetrics, sideLabel: string): string {
  const bar = (label: string, val: number, accent: string) => `
    <div class="metric-row">
      <span class="metric-label">${label}</span>
      <div class="metric-track"><div class="metric-fill" style="width:${Math.min(100, val)}%;background:${accent}"></div></div>
      <span class="metric-num">${val}</span>
    </div>`;

  const warningsHtml = metrics.warnings.length
    ? `<div class="comp-warnings">${metrics.warnings.map((w) => `<div class="warn-chip">! ${escapeHtml(w)}</div>`).join('')}</div>`
    : '';

  return `
    <div class="comp-card">
      <div class="comp-card-head">
        <span>${escapeHtml(sideLabel)} Comp Profile</span>
        <span class="archetype-pill">${escapeHtml(metrics.primaryArchetype)}</span>
      </div>
      <div class="dmg-split">
        <span class="ap-lbl">AP ${metrics.apSharePct}%</span>
        <div class="dmg-bar">
          <div class="dmg-ap" style="width:${metrics.apSharePct}%"></div>
          <div class="dmg-ad" style="width:${metrics.adSharePct}%"></div>
        </div>
        <span class="ad-lbl">AD ${metrics.adSharePct}%</span>
      </div>
      ${bar('Early (0-15m)', metrics.early, '#38BDF8')}
      ${bar('Mid (15-25m)', metrics.mid, '#00AEEF')}
      ${bar('Late (25m+)', metrics.late, '#A855F7')}
      ${bar('Hard Engage', metrics.engage, '#F59E0B')}
      ${bar('Frontline', metrics.frontline, '#10B981')}
      ${bar('Waveclear', metrics.waveclear, '#6366F1')}
      ${warningsHtml}
    </div>
  `;
}
