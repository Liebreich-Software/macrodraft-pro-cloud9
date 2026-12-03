import { getChampion, ROLES } from '../data/champions.ts';
import type {
  DataOrigin,
  NormalizedGame,
  NormalizedSeries,
  NormalizedTeamGame,
  OpponentMacroReport,
  PlayerPoolEntry,
  PlayerScoutingProfile,
  Role,
  Side,
  ZoneProximity,
} from '../types.ts';

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function pct(part: number, total: number): number {
  if (total <= 0) return 0;
  return round1((part / total) * 100);
}

function avg(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function listTeams(seriesList: NormalizedSeries[]): string[] {
  const counts = new Map<string, number>();
  for (const s of seriesList) {
    for (const g of s.games) {
      counts.set(g.blue.teamName, (counts.get(g.blue.teamName) ?? 0) + 1);
      counts.set(g.red.teamName, (counts.get(g.red.teamName) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

interface TeamGameSlice {
  game: NormalizedGame;
  team: NormalizedTeamGame;
  opponent: NormalizedTeamGame;
  side: Side;
}

function resolveDataOrigin(games: NormalizedGame[]): DataOrigin {
  if (games.some((g) => g.dataOrigin === 'grid-live-api')) return 'grid-live-api';
  if (games.some((g) => g.dataOrigin === 'grid-json-upload')) return 'grid-json-upload';
  return 'synthetic-sample';
}

export function generateOpponentMacroReport(
  seriesList: NormalizedSeries[],
  teamName: string
): OpponentMacroReport {
  const targetLower = teamName.trim().toLowerCase();
  const matchingSeriesIds = new Set<string>();
  const slices: TeamGameSlice[] = [];

  for (const s of seriesList) {
    for (const g of s.games) {
      if (g.blue.teamName.toLowerCase() === targetLower) {
        matchingSeriesIds.add(s.seriesId);
        slices.push({ game: g, team: g.blue, opponent: g.red, side: 'blue' });
      } else if (g.red.teamName.toLowerCase() === targetLower) {
        matchingSeriesIds.add(s.seriesId);
        slices.push({ game: g, team: g.red, opponent: g.blue, side: 'red' });
      }
    }
  }

  const canonicalName = slices[0]?.team.teamName ?? teamName;
  const gamesPlayed = slices.length;
  const wins = slices.filter((s) => s.team.won).length;
  const blueSlices = slices.filter((s) => s.side === 'blue');
  const redSlices = slices.filter((s) => s.side === 'red');
  const blueWins = blueSlices.filter((s) => s.team.won).length;
  const redWins = redSlices.filter((s) => s.team.won).length;

  const blueWinRate = pct(blueWins, blueSlices.length);
  const redWinRate = pct(redWins, redSlices.length);
  const sideWinDelta = round1(blueWinRate - redWinRate);

  let recommendedSideForUs: Side = 'blue';
  let sideSelectionReason = 'Balanced side split; Blue Side secures first-pick priority on S+ flex picks.';
  if (sideWinDelta >= 15) {
    recommendedSideForUs = 'blue';
    sideSelectionReason = `Take BLUE SIDE to deny ${canonicalName}'s +${sideWinDelta}pp Blue-side comfort (${blueWinRate}% Blue vs ${redWinRate}% Red).`;
  } else if (sideWinDelta <= -15) {
    recommendedSideForUs = 'red';
    sideSelectionReason = `Take RED SIDE to deny ${canonicalName}'s counter-pick leverage (${redWinRate}% Red vs ${blueWinRate}% Blue) and secure R5 last-pick.`;
  }

  const computeCurve = (list: TeamGameSlice[]) => ({
    at10: Math.round(avg(list.map((s) => s.team.goldDiffAt10))),
    at15: Math.round(avg(list.map((s) => s.team.goldDiffAt15))),
    at20: Math.round(avg(list.map((s) => s.team.goldDiffAt20))),
    end: Math.round(avg(list.map((s) => s.team.goldDiffEnd))),
  });

  const goldCurve = computeCurve(slices);
  const blueGoldCurve = computeCurve(blueSlices);
  const redGoldCurve = computeCurve(redSlices);

  const jungleProximity: ZoneProximity = {
    topLane: Math.round(avg(slices.map((s) => s.team.jungleProximity.topLane))),
    midLane: Math.round(avg(slices.map((s) => s.team.jungleProximity.midLane))),
    botLane: Math.round(avg(slices.map((s) => s.team.jungleProximity.botLane))),
    grubRiver: Math.round(avg(slices.map((s) => s.team.jungleProximity.grubRiver))),
    drakeRiver: Math.round(avg(slices.map((s) => s.team.jungleProximity.drakeRiver))),
    enemyJungle: Math.round(avg(slices.map((s) => s.team.jungleProximity.enemyJungle))),
  };

  // Track bans directed AGAINST this team by their opponents
  const bansAgainstTeam = new Map<string, number>();
  for (const sl of slices) {
    const oppSide: Side = sl.side === 'blue' ? 'red' : 'blue';
    for (const act of sl.game.draftActions) {
      if (act.type === 'ban' && act.side === oppSide) {
        bansAgainstTeam.set(act.champion, (bansAgainstTeam.get(act.champion) ?? 0) + 1);
      }
    }
  }

  // Aggregate Player Pools & Champion Stats
  const roleBuckets = new Map<
    Role,
    {
      playerName: string;
      games: number;
      kills: number;
      deaths: number;
      assists: number;
      csPerMinSum: number;
      goldShareSum: number;
      champs: Map<string, { games: number; wins: number; k: number; d: number; a: number; goldDiffSum: number }>;
    }
  >();

  for (const sl of slices) {
    const teamTotalGold = Math.max(1, sl.team.players.reduce((acc, p) => acc + p.gold, 0));
    for (const p of sl.team.players) {
      let bucket = roleBuckets.get(p.role);
      if (!bucket) {
        bucket = {
          playerName: p.playerName,
          games: 0,
          kills: 0,
          deaths: 0,
          assists: 0,
          csPerMinSum: 0,
          goldShareSum: 0,
          champs: new Map(),
        };
        roleBuckets.set(p.role, bucket);
      }
      bucket.playerName = p.playerName;
      bucket.games += 1;
      bucket.kills += p.kills;
      bucket.deaths += p.deaths;
      bucket.assists += p.assists;
      bucket.csPerMinSum += p.cs / Math.max(1, sl.game.durationMinutes);
      bucket.goldShareSum += (p.gold / teamTotalGold) * 100;

      const cStat = bucket.champs.get(p.champion) ?? { games: 0, wins: 0, k: 0, d: 0, a: 0, goldDiffSum: 0 };
      cStat.games += 1;
      if (sl.team.won) cStat.wins += 1;
      cStat.k += p.kills;
      cStat.d += p.deaths;
      cStat.a += p.assists;
      cStat.goldDiffSum += sl.team.goldDiffAt15;
      bucket.champs.set(p.champion, cStat);
    }
  }

  const players: PlayerScoutingProfile[] = [];
  const banCandidates = new Map<
    string,
    { champion: string; role: Role; games: number; wins: number; bannedAgainst: number }
  >();

  for (const role of ROLES) {
    const b = roleBuckets.get(role);
    if (!b) continue;
    const pool: PlayerPoolEntry[] = [...b.champs.entries()]
      .map(([champion, st]) => {
        const banCountAgainst = bansAgainstTeam.get(champion) ?? 0;
        const winRate = pct(st.wins, st.games);
        const kda = round1((st.k + st.a) / Math.max(1, st.d));
        const presencePct = pct(st.games + banCountAgainst, Math.max(1, gamesPlayed));
        banCandidates.set(champion, {
          champion,
          role,
          games: (banCandidates.get(champion)?.games ?? 0) + st.games,
          wins: (banCandidates.get(champion)?.wins ?? 0) + st.wins,
          bannedAgainst: banCountAgainst,
        });
        return {
          champion,
          games: st.games,
          wins: st.wins,
          winRate,
          kda,
          avgGoldDiffProxy: Math.round(st.goldDiffSum / st.games),
          banCountAgainst,
          presencePct,
        };
      })
      .sort((a, bEntry) => bEntry.games - a.games || bEntry.winRate - a.winRate || bEntry.banCountAgainst - a.banCountAgainst);

    const uniqueChampions = pool.length;
    const diversityRatio = b.games > 0 ? uniqueChampions / Math.min(b.games, 8) : 0;
    const fearlessResilienceScore = Math.min(100, Math.round(diversityRatio * 75 + Math.min(25, uniqueChampions * 4)));
    let pinchAlert: string | null = null;
    if (b.games >= 4 && uniqueChampions <= 4) {
      pinchAlert = `Shallow Fearless Pool (${uniqueChampions} champs in ${b.games}G): 2 bans + Game 1–2 lockouts force off-comfort pick.`;
    } else if (pool[0] && pool[0].games / Math.max(1, b.games) >= 0.45) {
      pinchAlert = `High dependency on ${pool[0].champion} (${pool[0].games}/${b.games} games, ${pool[0].winRate}% WR).`;
    }

    players.push({
      playerName: b.playerName,
      role,
      gamesPlayed: b.games,
      uniqueChampions,
      kda: round1((b.kills + b.assists) / Math.max(1, b.deaths)),
      avgCsPerMin: round1(b.csPerMinSum / Math.max(1, b.games)),
      goldSharePct: round1(b.goldShareSum / Math.max(1, b.games)),
      pool,
      fearlessResilienceScore,
      pinchAlert,
    });
  }

  // Also include heavily respect-banned champions that never made it through draft!
  for (const [champ, banCount] of bansAgainstTeam.entries()) {
    if (!banCandidates.has(champ) && banCount >= 2) {
      const profile = getChampion(champ);
      banCandidates.set(champ, {
        champion: champ,
        role: profile?.roles[0] ?? 'MID',
        games: 0,
        wins: 0,
        bannedAgainst: banCount,
      });
    }
  }

  const topBanTargets = [...banCandidates.values()]
    .map((c) => {
      const profile = getChampion(c.champion);
      const flexCount = profile?.roles.length ?? 1;
      const winRate = c.games > 0 ? pct(c.wins, c.games) : 65; // respect-ban prior
      const banMagnetPct = pct(c.bannedAgainst, Math.max(1, gamesPlayed));
      const pickRatePct = pct(c.games, Math.max(1, gamesPlayed));
      const threatScore = Math.min(
        100,
        Math.round(
          banMagnetPct * 0.48 +
            pickRatePct * 0.34 +
            (winRate / 100) * 26 +
            (flexCount > 1 ? 10 : 0) +
            (profile?.metaTier === 'S+' ? 8 : profile?.metaTier === 'S' ? 4 : 0)
        )
      );
      const reasons: string[] = [];
      if (c.bannedAgainst >= 2) reasons.push(`Banned vs them ${c.bannedAgainst}/${gamesPlayed}G`);
      if (c.games >= 2) reasons.push(`${c.wins}-${c.games - c.wins} (${winRate}% WR)`);
      if (flexCount > 1) reasons.push(`${flexCount}-role flex`);
      return {
        champion: c.champion,
        role: c.role,
        games: c.games,
        winRate,
        bannedAgainstCount: c.bannedAgainst,
        flexCount,
        threatScore,
        reason: reasons.join(' · ') || 'High meta priority',
      };
    })
    .sort((a, b) => b.threatScore - a.threatScore || b.bannedAgainstCount - a.bannedAgainstCount)
    .slice(0, 8);

  const firstBloodRate = pct(slices.filter((s) => s.team.firstBlood).length, gamesPlayed);
  const firstTowerRate = pct(slices.filter((s) => s.team.firstTower).length, gamesPlayed);
  const firstDragonRate = pct(slices.filter((s) => s.team.firstDragon).length, gamesPlayed);
  const dragonSoulRate = pct(slices.filter((s) => s.team.dragonSoul).length, gamesPlayed);
  const avgVoidgrubs = round1(avg(slices.map((s) => s.team.voidgrubs)));
  const grubMajorityRate = pct(slices.filter((s) => s.team.voidgrubs >= 4).length, gamesPlayed);
  const heraldRate = pct(slices.filter((s) => s.team.heralds >= 1).length, gamesPlayed);
  const avgBarons = round1(avg(slices.map((s) => s.team.barons)));
  const avgDurationMinutes = round1(avg(slices.map((s) => s.game.durationMinutes)));
  const avgObjectiveSetupLeadSec = Math.round(avg(slices.map((s) => s.team.objectiveSetupLeadSec)));
  const avgVisionScorePerMin = round1(avg(slices.map((s) => s.team.visionScorePerMin)));

  // Synthesize Macro Identity Tags & Actionable Coach Exploits
  const macroIdentityTags: string[] = [];
  const coachExploits: string[] = [];

  if (avgVoidgrubs >= 3.8 || jungleProximity.grubRiver >= 75) {
    macroIdentityTags.push('Top-River & Voidgrubs Priority');
    coachExploits.push(
      `Contest 6:00 Voidgrubs with Top/Mid push priority — ${canonicalName} averages ${avgVoidgrubs} Grubs/G (${grubMajorityRate}% majority) and routes ${jungleProximity.grubRiver}/100 proximity top-river.`
    );
  }
  if (firstDragonRate >= 65 || jungleProximity.drakeRiver >= 75) {
    macroIdentityTags.push('Bot-Side Dragon Soul Scaling');
    coachExploits.push(
      `Punish bot-heavy pathing (${jungleProximity.botLane}/100 Bot proximity, ${dragonSoulRate}% Soul rate): trade cross-map Voidgrubs + Top plates @ 6–14m to break open early tower gold.`
    );
  }
  if (jungleProximity.enemyJungle >= 75) {
    macroIdentityTags.push('Aggressive Counter-Jungling & Flex');
    coachExploits.push(
      `Protect level-1/level-4 jungle entrances (Enemy Jungle Invade index ${jungleProximity.enemyJungle}/100) — draft strong 2v2 Mid/Jungle skirmishers instead of passive farm lanes.`
    );
  }
  if (goldCurve.at10 <= -400) {
    macroIdentityTags.push('Slow Early / Mid-Late Comback');
    coachExploits.push(
      `Accelerate pre-15 tempo: ${canonicalName} averages ${goldCurve.at10}g @10m. Draft early tower-siege & dive comps to close before their 25m+ scaling spike.`
    );
  } else if (goldCurve.at10 >= 400 && goldCurve.end < 0) {
    macroIdentityTags.push('Early Spike / Post-20m Falloff');
    coachExploits.push(
      `Absorb early aggression (+${goldCurve.at10}g @10m drops to ${goldCurve.end}g at End). Avoid coinflip skirmishes pre-14m and out-setup mid-game Baron/Dragon fights.`
    );
  }
  if (avgObjectiveSetupLeadSec <= 40 || avgVisionScorePerMin <= 3.35) {
    macroIdentityTags.push('Late Objective Setups / Vision Leak');
    coachExploits.push(
      `Arrive 50s+ before neutral spawns: ${canonicalName} averages only ${avgObjectiveSetupLeadSec}s setup lead (${avgVisionScorePerMin} vis/min) — force face-check traps in river chokes.`
    );
  }
  if (sideWinDelta >= 15) {
    macroIdentityTags.push(`Blue-Side Specialist (+${sideWinDelta}pp)`);
    coachExploits.push(sideSelectionReason);
  } else if (sideWinDelta <= -15) {
    macroIdentityTags.push(`Red-Side Counter Specialist (${Math.abs(sideWinDelta)}pp)`);
    coachExploits.push(sideSelectionReason);
  }

  const pinchedPlayers = players.filter((p) => p.pinchAlert);
  if (pinchedPlayers.length > 0) {
    coachExploits.push(
      `Fearless Pool Pinch Opportunity: ${pinchedPlayers.map((p) => `${p.playerName} (${p.role}, ${p.uniqueChampions} champs)`).join(', ')} — target-ban in Phase 2 of Games 2–5.`
    );
  }

  if (macroIdentityTags.length === 0) {
    macroIdentityTags.push('Balanced Tempo & Standard Macro');
  }

  return {
    teamName: canonicalName,
    dataOrigin: resolveDataOrigin(slices.map((s) => s.game)),
    seriesCount: matchingSeriesIds.size,
    gamesPlayed,
    wins,
    winRate: pct(wins, gamesPlayed),
    blueGames: blueSlices.length,
    blueWinRate,
    redGames: redSlices.length,
    redWinRate,
    sideWinDelta,
    recommendedSideForUs,
    sideSelectionReason,
    firstBloodRate,
    firstTowerRate,
    firstDragonRate,
    dragonSoulRate,
    avgVoidgrubs,
    grubMajorityRate,
    heraldRate,
    avgBarons,
    avgDurationMinutes,
    avgObjectiveSetupLeadSec,
    avgVisionScorePerMin,
    goldCurve,
    blueGoldCurve,
    redGoldCurve,
    jungleProximity,
    topBanTargets,
    players,
    macroIdentityTags,
    coachExploits,
  };
}
