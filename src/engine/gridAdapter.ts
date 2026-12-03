import { getChampion, normalizeChampionName, ROLES } from '../data/champions.ts';
import type {
  DataOrigin,
  GridGameState,
  GridGraphQLSeriesStateResponse,
  GridIngestResult,
  GridObjectiveState,
  GridPlayerStateGame,
  GridSeriesState,
  GridTeamStateGame,
  NormalizedDraftAction,
  NormalizedGame,
  NormalizedPlayerGame,
  NormalizedSeries,
  NormalizedTeamGame,
  Role,
  Side,
  ZoneProximity,
} from '../types.ts';

/**
 * Official GRID Esports Open Access Endpoints (Riot Games Open Access powered by GRID)
 * Authentication header: `x-api-key: <YOUR_GRID_OPEN_ACCESS_KEY>`
 * League of Legends Title ID in GRID Central Data: `3`
 */
export const GRID_OPEN_ACCESS_ENDPOINTS = {
  centralData: 'https://api-op.grid.gg/central-data/graphql',
  seriesState: 'https://api-op.grid.gg/live-data-feed/series-state/graphql',
  lolTitleId: '3',
} as const;

export const GRID_CENTRAL_DATA_RECENT_LOL_SERIES_QUERY = `
query RecentLoLSeries($first: Int!) {
  allSeries(
    first: $first
    filter: { titleId: 3, types: ESPORTS }
    orderBy: StartTimeScheduled
    orderDirection: DESC
  ) {
    edges {
      node {
        id
        startTimeScheduled
        format { nameShortened }
        tournament { id name }
        teams {
          baseInfo { id name }
        }
      }
    }
  }
}`.trim();

export const GRID_SERIES_STATE_QUERY = `
query GetLoLSeriesState($seriesId: ID!) {
  seriesState(id: $seriesId) {
    id
    started
    finished
    format
    teams {
      id
      name
      won
      score
    }
    games {
      id
      sequenceNumber
      finished
      draftActions {
        id
        type
        sequenceNumber
        drafter { id type }
        draftable { id type name }
      }
      teams {
        id
        name
        side
        won
        kills
        deaths
        netWorth
        money
        structuresDestroyed
        objectives {
          id
          type
          completionCount
        }
        players {
          id
          name
          character { id name }
          kills
          deaths
          killAssistsGiven
          netWorth
          money
          unitKills { unitName count }
        }
      }
    }
  }
}`.trim();

const DEFAULT_ZONE_PROX: ZoneProximity = {
  topLane: 55,
  midLane: 62,
  botLane: 58,
  grubRiver: 56,
  drakeRiver: 56,
  enemyJungle: 50,
};

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function toFiniteNumber(v: unknown, fallback = 0): number {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v) : NaN;
  return Number.isFinite(n) ? n : fallback;
}

function getObjectiveCount(objectives: GridObjectiveState[] | undefined, keywords: string[]): number {
  if (!Array.isArray(objectives)) return 0;
  let total = 0;
  for (const obj of objectives) {
    if (!obj || typeof obj.type !== 'string') continue;
    const t = obj.type.toLowerCase();
    if (keywords.some((kw) => t.includes(kw))) {
      total += toFiniteNumber(obj.completionCount, 0);
    }
  }
  return total;
}

function parseTowers(team: GridTeamStateGame): number {
  if (typeof team.structuresDestroyed === 'number' && Number.isFinite(team.structuresDestroyed)) {
    return Math.max(0, team.structuresDestroyed);
  }
  if (isObject(team.structuresDestroyed)) {
    const turrets = toFiniteNumber((team.structuresDestroyed as { turrets?: unknown }).turrets, 0);
    if (turrets > 0) return turrets;
  }
  return getObjectiveCount(team.objectives, ['tower', 'turret']);
}

function inferPlayerRoles(players: GridPlayerStateGame[]): NormalizedPlayerGame[] {
  const usedRoles = new Set<Role>();
  const resolved: Array<{ raw: GridPlayerStateGame; champion: string; role: Role | null }> = players.map((p) => {
    const champRaw = p.character?.name ?? p.championName ?? 'Unknown';
    const champion = normalizeChampionName(champRaw);
    const explicit = p.role && ROLES.includes(p.role) ? p.role : null;
    if (explicit && !usedRoles.has(explicit)) {
      usedRoles.add(explicit);
      return { raw: p, champion, role: explicit };
    }
    return { raw: p, champion, role: null };
  });

  // Infer missing roles from champion primary/secondary role, then positional fallback
  for (const entry of resolved) {
    if (entry.role) continue;
    const profile = getChampion(entry.champion);
    if (profile) {
      const candidate = profile.roles.find((r) => !usedRoles.has(r));
      if (candidate) {
        entry.role = candidate;
        usedRoles.add(candidate);
      }
    }
  }

  for (const entry of resolved) {
    if (entry.role) continue;
    const fallback = ROLES.find((r) => !usedRoles.has(r)) ?? 'TOP';
    entry.role = fallback;
    usedRoles.add(fallback);
  }

  return resolved.map(({ raw, champion, role }) => {
    const unitCs = Array.isArray(raw.unitKills)
      ? raw.unitKills.reduce((acc, u) => acc + toFiniteNumber(u?.count, 0), 0)
      : 0;
    const cs = toFiniteNumber(raw.creepScore, unitCs);
    const gold = toFiniteNumber(raw.netWorth ?? raw.money, 0);
    const assists = toFiniteNumber(raw.killAssistsGiven ?? raw.assists, 0);

    return {
      playerId: String(raw.id ?? raw.name ?? 'unknown-player'),
      playerName: String(raw.name ?? 'Unknown Player').trim(),
      role: role!,
      champion,
      kills: Math.max(0, toFiniteNumber(raw.kills, 0)),
      deaths: Math.max(0, toFiniteNumber(raw.deaths, 0)),
      assists: Math.max(0, assists),
      gold: Math.max(0, gold),
      cs: Math.max(0, cs),
      visionScore: Math.max(0, toFiniteNumber(raw.visionScore, 0)),
    };
  });
}

function normalizeTeamSide(team: GridTeamStateGame, index: number): Side {
  if (typeof team.side === 'string') {
    const lower = team.side.toLowerCase();
    if (lower === 'blue') return 'blue';
    if (lower === 'red') return 'red';
  }
  return index === 0 ? 'blue' : 'red';
}

function normalizeGame(
  seriesId: string,
  patch: string,
  tournamentName: string,
  playedAt: string,
  dataOrigin: DataOrigin,
  game: GridGameState,
  warnings: string[]
): NormalizedGame | null {
  if (!isObject(game) || !Array.isArray(game.teams) || game.teams.length < 2) {
    warnings.push(`Series ${seriesId}: skipped game ${String((game as { id?: unknown })?.id ?? '?')} (requires 2 teams).`);
    return null;
  }

  const rawT0 = game.teams[0]!;
  const rawT1 = game.teams[1]!;
  const side0 = normalizeTeamSide(rawT0, 0);
  const rawBlue = side0 === 'blue' ? rawT0 : rawT1;
  const rawRed = side0 === 'blue' ? rawT1 : rawT0;

  if (!rawBlue.name || !rawRed.name) {
    warnings.push(`Series ${seriesId} game ${game.sequenceNumber}: missing team name.`);
    return null;
  }

  const telemetry = game.macroTelemetry;
  const durationMinutes = Math.max(15, toFiniteNumber(telemetry?.durationMinutes, 31));

  const buildTeam = (raw: GridTeamStateGame, side: Side, oppRaw: GridTeamStateGame): NormalizedTeamGame => {
    const players = Array.isArray(raw.players) ? inferPlayerRoles(raw.players) : [];
    const playerKills = players.reduce((s, p) => s + p.kills, 0);
    const playerDeaths = players.reduce((s, p) => s + p.deaths, 0);
    const playerGold = players.reduce((s, p) => s + p.gold, 0);

    const kills = raw.kills !== undefined ? Math.max(0, toFiniteNumber(raw.kills, playerKills)) : playerKills;
    const deaths = raw.deaths !== undefined ? Math.max(0, toFiniteNumber(raw.deaths, playerDeaths)) : playerDeaths;
    const gold = raw.netWorth !== undefined || raw.money !== undefined
      ? Math.max(0, toFiniteNumber(raw.netWorth ?? raw.money, playerGold))
      : playerGold;
    const oppGold = oppRaw.netWorth !== undefined || oppRaw.money !== undefined
      ? Math.max(0, toFiniteNumber(oppRaw.netWorth ?? oppRaw.money, 0))
      : (Array.isArray(oppRaw.players) ? oppRaw.players.reduce((s, p) => s + toFiniteNumber(p.netWorth ?? p.money, 0), 0) : 0);

    const won = typeof raw.won === 'boolean'
      ? raw.won
      : typeof raw.score === 'number' && typeof oppRaw.score === 'number'
        ? raw.score > oppRaw.score
        : gold >= oppGold;

    const dragons = getObjectiveCount(raw.objectives, ['dragon', 'drake']);
    const voidgrubs = getObjectiveCount(raw.objectives, ['voidgrub', 'grub']);
    const heralds = getObjectiveCount(raw.objectives, ['herald']);
    const barons = getObjectiveCount(raw.objectives, ['baron', 'nashor']);
    const towers = parseTowers(raw);

    const sign = side === 'blue' ? 1 : -1;
    const endDiff = telemetry
      ? sign * toFiniteNumber(telemetry.blueGoldDiffEnd, gold - oppGold)
      : gold - oppGold;

    const goldDiffAt10 = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffAt10, 0) : Math.round(endDiff * 0.22);
    const goldDiffAt15 = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffAt15, 0) : Math.round(endDiff * 0.45);
    const goldDiffAt20 = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffAt20, 0) : Math.round(endDiff * 0.72);

    const totalVision = players.reduce((s, p) => s + p.visionScore, 0);
    const visionPerMin = telemetry
      ? toFiniteNumber(telemetry.visionScorePerMin[side], 3.5)
      : totalVision > 0
        ? Number((totalVision / durationMinutes / 2.2).toFixed(2))
        : 3.6;

    return {
      teamId: String(raw.id ?? raw.name),
      teamName: raw.name.trim(),
      side,
      won,
      kills,
      deaths,
      gold,
      towers,
      dragons,
      barons,
      voidgrubs,
      heralds,
      firstBlood: telemetry ? telemetry.firstBloodSide === side : getObjectiveCount(raw.objectives, ['firstblood']) > 0,
      firstTower: telemetry ? telemetry.firstTowerSide === side : getObjectiveCount(raw.objectives, ['firsttower']) > 0,
      firstDragon: telemetry ? telemetry.firstDragonSide === side : dragons >= 1 && getObjectiveCount(oppRaw.objectives, ['dragon']) === 0,
      dragonSoul: telemetry ? telemetry.dragonSoulSide === side : dragons >= 4,
      objectiveSetupLeadSec: telemetry ? toFiniteNumber(telemetry.objectiveSetupLeadSec[side], 45) : 45,
      visionScorePerMin: visionPerMin,
      goldDiffAt10,
      goldDiffAt15,
      goldDiffAt20,
      goldDiffEnd: endDiff,
      jungleProximity: telemetry ? telemetry.jungleProximity[side] : { ...DEFAULT_ZONE_PROX },
      players,
    };
  };

  const blue = buildTeam(rawBlue, 'blue', rawRed);
  const red = buildTeam(rawRed, 'red', rawBlue);

  const draftActions: NormalizedDraftAction[] = Array.isArray(game.draftActions)
    ? game.draftActions
        .filter((a) => isObject(a) && a.draftable && typeof a.draftable.name === 'string')
        .map((a, idx) => {
          const actionType = (String(a.type ?? '').toLowerCase() === 'ban' ? 'ban' : 'pick') as 'ban' | 'pick';
          const drafterId = String(a.drafter?.id ?? '');
          const side: Side = drafterId === blue.teamId ? 'blue' : drafterId === red.teamId ? 'red' : idx % 2 === 0 ? 'blue' : 'red';
          return {
            sequenceNumber: toFiniteNumber(a.sequenceNumber, idx + 1),
            type: actionType,
            side,
            teamId: drafterId || (side === 'blue' ? blue.teamId : red.teamId),
            champion: normalizeChampionName(a.draftable.name),
          };
        })
        .sort((a, b) => a.sequenceNumber - b.sequenceNumber)
    : [];

  return {
    gameId: String(game.id ?? `${seriesId}-g${game.sequenceNumber}`),
    seriesId,
    sequenceNumber: Math.max(1, toFiniteNumber(game.sequenceNumber, 1)),
    durationMinutes,
    patch,
    tournamentName,
    playedAt,
    dataOrigin,
    draftActions,
    blue,
    red,
  };
}

function normalizeFormat(raw?: string): 'bo1' | 'bo3' | 'bo5' {
  const s = String(raw ?? 'bo3').toLowerCase();
  if (s.includes('5')) return 'bo5';
  if (s.includes('1')) return 'bo1';
  return 'bo3';
}

function extractRawSeriesList(payload: unknown): GridSeriesState[] | null {
  if (Array.isArray(payload)) {
    return payload.filter(isObject) as unknown as GridSeriesState[];
  }
  if (!isObject(payload)) return null;

  // GraphQL wrapper: { data: { seriesState: ... } }
  if (isObject(payload.data) && isObject((payload.data as { seriesState?: unknown }).seriesState)) {
    return [(payload.data as { seriesState: GridSeriesState }).seriesState];
  }

  // Wrapper: { seriesState: ... }
  if (isObject(payload.seriesState)) {
    return [payload.seriesState as unknown as GridSeriesState];
  }

  // Batch wrapper: { series: [...] }
  if (Array.isArray(payload.series)) {
    return payload.series.filter(isObject) as unknown as GridSeriesState[];
  }

  // Direct GridSeriesState object
  if (Array.isArray(payload.games)) {
    return [payload as unknown as GridSeriesState];
  }

  return null;
}

/**
 * Parses and validates GRID Series State payloads (single GraphQL response,
 * end-state JSON file, or array of series). Never throws on malformed input —
 * returns structured `ok / errors / warnings` diagnostics.
 */
export function parseGridPayload(
  input: string | unknown,
  defaultOrigin: DataOrigin = 'grid-json-upload'
): GridIngestResult {
  const warnings: string[] = [];
  const errors: string[] = [];
  let parsed: unknown = input;

  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (!trimmed) {
      return { ok: false, series: [], warnings, errors: ['Input JSON is empty.'] };
    }
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { ok: false, series: [], warnings, errors: [`Invalid JSON syntax: ${msg}`] };
    }
  }

  // Check for GraphQL errors array
  if (isObject(parsed) && Array.isArray((parsed as GridGraphQLSeriesStateResponse).errors)) {
    const gqlErrors = (parsed as GridGraphQLSeriesStateResponse).errors!;
    if (gqlErrors.length > 0 && !(parsed as GridGraphQLSeriesStateResponse).data?.seriesState) {
      return {
        ok: false,
        series: [],
        warnings,
        errors: gqlErrors.map((e) => `GRID GraphQL error: ${e?.message ?? 'Unknown error'}`),
      };
    }
  }

  const rawList = extractRawSeriesList(parsed);
  if (!rawList || rawList.length === 0) {
    return {
      ok: false,
      series: [],
      warnings,
      errors: [
        'Payload does not match GRID Series State schema (expected `data.seriesState`, `seriesState`, `{ games: [...] }`, or an array of series).',
      ],
    };
  }

  const normalizedSeries: NormalizedSeries[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const raw = rawList[i]!;
    const seriesId = String(raw.id ?? `imported-series-${i + 1}`);
    if (!Array.isArray(raw.games) || raw.games.length === 0) {
      errors.push(`Series "${seriesId}" has no games array.`);
      continue;
    }

    const origin: DataOrigin = raw.dataOrigin ?? defaultOrigin;
    const patch = String(raw.patch ?? 'Live GRID');
    const tournamentName = String(raw.tournamentName ?? 'GRID Series Import');
    const playedAt = String(raw.playedAt ?? new Date().toISOString());

    const games: NormalizedGame[] = [];
    for (const rawGame of raw.games) {
      const g = normalizeGame(seriesId, patch, tournamentName, playedAt, origin, rawGame, warnings);
      if (g) games.push(g);
    }

    if (games.length === 0) {
      errors.push(`Series "${seriesId}" had 0 valid games after validation.`);
      continue;
    }

    const first = games[0]!;
    const teams: [string, string] =
      Array.isArray(raw.teams) && raw.teams.length >= 2 && raw.teams[0]?.name && raw.teams[1]?.name
        ? [raw.teams[0].name.trim(), raw.teams[1].name.trim()]
        : [first.blue.teamName, first.red.teamName];

    normalizedSeries.push({
      seriesId,
      format: normalizeFormat(raw.format),
      tournamentName,
      patch,
      playedAt,
      dataOrigin: origin,
      teams,
      games,
    });
  }

  return {
    ok: normalizedSeries.length > 0,
    series: normalizedSeries,
    warnings,
    errors,
  };
}

/**
 * Optional Live GRID Open Access GraphQL Connector.
 * Calls the official GRID Series State endpoint using `x-api-key`.
 * Works in Node 22 or browsers (subject to GRID CORS policy; falls back with clear error messaging).
 */
export async function fetchGridSeriesStateLive(
  seriesId: string,
  apiKey: string,
  endpoint: string = GRID_OPEN_ACCESS_ENDPOINTS.seriesState,
  fetchImpl: typeof fetch = fetch
): Promise<GridIngestResult> {
  const cleanId = seriesId.trim();
  const cleanKey = apiKey.trim();
  if (!cleanId) {
    return { ok: false, series: [], warnings: [], errors: ['Series ID is required.'] };
  }
  if (!cleanKey) {
    return { ok: false, series: [], warnings: [], errors: ['GRID Open Access API key (`x-api-key`) is required.'] };
  }

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': cleanKey,
      },
      body: JSON.stringify({
        query: GRID_SERIES_STATE_QUERY,
        variables: { seriesId: cleanId },
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        series: [],
        warnings: [],
        errors: [`GRID API HTTP ${response.status} ${response.statusText}. Verify your x-api-key and seriesId.`],
      };
    }

    const json = (await response.json()) as unknown;
    return parseGridPayload(json, 'grid-live-api');
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      series: [],
      warnings: [],
      errors: [
        `Network/CORS error contacting GRID API (${msg}). Tip: Download the JSON via curl/Companion CLI and drop it into the JSON Importer.`,
      ],
    };
  }
}
