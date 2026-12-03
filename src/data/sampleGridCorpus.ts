import type { GridGameState, GridSeriesState, Role, Side, ZoneProximity } from '../types.ts';

/**
 * SYNTHETIC SAMPLE PRO-MATCH CORPUS (12 Bo3/Bo5 Series — 30 Individual Games)
 *
 * Clearly tagged with `dataOrigin: 'synthetic-sample'`.
 * Modeled faithfully on the official GRID Esports Series State JSON structure
 * (series -> games -> draftActions + teams -> objectives + players) plus
 * derived minute-by-minute macroTelemetry snapshots so judges can evaluate
 * MacroDraft Pro 100% offline with zero API keys, and seamlessly swap in
 * real GRID Open Access JSON exports or live GraphQL responses at any time.
 */

interface RosterTemplate {
  teamId: string;
  teamName: string;
  players: Record<Role, { id: string; name: string }>;
}

export const SAMPLE_ROSTERS: Record<string, RosterTemplate> = {
  'Cloud9 Kia': {
    teamId: 'grid-team-c9',
    teamName: 'Cloud9 Kia',
    players: {
      TOP: { id: 'p-c9-top', name: 'Thanatos' },
      JGL: { id: 'p-c9-jgl', name: 'Blaber' },
      MID: { id: 'p-c9-mid', name: 'Loki' },
      BOT: { id: 'p-c9-bot', name: 'Zven' },
      SUP: { id: 'p-c9-sup', name: 'Vulcan' },
    },
  },
  'Team Liquid Honda': {
    teamId: 'grid-team-tl',
    teamName: 'Team Liquid Honda',
    players: {
      TOP: { id: 'p-tl-top', name: 'Impact' },
      JGL: { id: 'p-tl-jgl', name: 'UmTi' },
      MID: { id: 'p-tl-mid', name: 'APA' },
      BOT: { id: 'p-tl-bot', name: 'Yeon' },
      SUP: { id: 'p-tl-sup', name: 'CoreJJ' },
    },
  },
  'FlyQuest': {
    teamId: 'grid-team-fly',
    teamName: 'FlyQuest',
    players: {
      TOP: { id: 'p-fly-top', name: 'Bwipo' },
      JGL: { id: 'p-fly-jgl', name: 'Inspired' },
      MID: { id: 'p-fly-mid', name: 'Quad' },
      BOT: { id: 'p-fly-bot', name: 'Massu' },
      SUP: { id: 'p-fly-sup', name: 'Busio' },
    },
  },
  '100 Thieves': {
    teamId: 'grid-team-100t',
    teamName: '100 Thieves',
    players: {
      TOP: { id: 'p-100t-top', name: 'Sniper' },
      JGL: { id: 'p-100t-jgl', name: 'River' },
      MID: { id: 'p-100t-mid', name: 'Quid' },
      BOT: { id: 'p-100t-bot', name: 'FBI' },
      SUP: { id: 'p-100t-sup', name: 'Eyla' },
    },
  },
  'Shopify Rebellion': {
    teamId: 'grid-team-sr',
    teamName: 'Shopify Rebellion',
    players: {
      TOP: { id: 'p-sr-top', name: 'Fudge' },
      JGL: { id: 'p-sr-jgl', name: 'Contractz' },
      MID: { id: 'p-sr-mid', name: 'Palafox' },
      BOT: { id: 'p-sr-bot', name: 'Bvoy' },
      SUP: { id: 'p-sr-sup', name: 'Ceos' },
    },
  },
};

interface GameSpec {
  seq: number;
  blueTeam: string;
  redTeam: string;
  winner: Side;
  durationMin: number;
  blueBans: [string, string, string, string, string];
  redBans: [string, string, string, string, string];
  bluePicks: Record<Role, string>;
  redPicks: Record<Role, string>;
  blueKills: number;
  redKills: number;
  blueGold: number;
  redGold: number;
  blueTowers: number;
  redTowers: number;
  blueDragons: number;
  redDragons: number;
  blueGrubs: number;
  redGrubs: number;
  blueHeralds: number;
  redHeralds: number;
  blueBarons: number;
  redBarons: number;
  firstBloodSide: Side;
  firstTowerSide: Side;
  firstDragonSide: Side;
  dragonSoulSide: Side | 'none';
  blueGoldDiff: [number, number, number, number]; // @10, @15, @20, End
  setupLeadSec: [number, number]; // blue, red
  visionPerMin: [number, number]; // blue, red
  blueProx: ZoneProximity;
  redProx: ZoneProximity;
}

const ROLE_ORDER: Role[] = ['TOP', 'JGL', 'MID', 'BOT', 'SUP'];

function buildGame(seriesId: string, spec: GameSpec): GridGameState {
  const blueRoster = SAMPLE_ROSTERS[spec.blueTeam]!;
  const redRoster = SAMPLE_ROSTERS[spec.redTeam]!;

  // Standard 20-step pro draft action order
  const actions: Array<{ type: 'ban' | 'pick'; teamId: string; champ: string }> = [
    { type: 'ban', teamId: blueRoster.teamId, champ: spec.blueBans[0] },
    { type: 'ban', teamId: redRoster.teamId, champ: spec.redBans[0] },
    { type: 'ban', teamId: blueRoster.teamId, champ: spec.blueBans[1] },
    { type: 'ban', teamId: redRoster.teamId, champ: spec.redBans[1] },
    { type: 'ban', teamId: blueRoster.teamId, champ: spec.blueBans[2] },
    { type: 'ban', teamId: redRoster.teamId, champ: spec.redBans[2] },
    { type: 'pick', teamId: blueRoster.teamId, champ: spec.bluePicks.JGL },
    { type: 'pick', teamId: redRoster.teamId, champ: spec.redPicks.BOT },
    { type: 'pick', teamId: redRoster.teamId, champ: spec.redPicks.SUP },
    { type: 'pick', teamId: blueRoster.teamId, champ: spec.bluePicks.BOT },
    { type: 'pick', teamId: blueRoster.teamId, champ: spec.bluePicks.SUP },
    { type: 'pick', teamId: redRoster.teamId, champ: spec.redPicks.JGL },
    { type: 'ban', teamId: redRoster.teamId, champ: spec.redBans[3] },
    { type: 'ban', teamId: blueRoster.teamId, champ: spec.blueBans[3] },
    { type: 'ban', teamId: redRoster.teamId, champ: spec.redBans[4] },
    { type: 'ban', teamId: blueRoster.teamId, champ: spec.blueBans[4] },
    { type: 'pick', teamId: redRoster.teamId, champ: spec.redPicks.MID },
    { type: 'pick', teamId: blueRoster.teamId, champ: spec.bluePicks.MID },
    { type: 'pick', teamId: blueRoster.teamId, champ: spec.bluePicks.TOP },
    { type: 'pick', teamId: redRoster.teamId, champ: spec.redPicks.TOP },
  ];

  const makePlayers = (roster: RosterTemplate, picks: Record<Role, string>, teamKills: number, teamDeaths: number, teamGold: number, won: boolean) => {
    const killWeights: Record<Role, number> = { TOP: 0.18, JGL: 0.21, MID: 0.26, BOT: 0.29, SUP: 0.06 };
    const deathWeights: Record<Role, number> = { TOP: 0.22, JGL: 0.21, MID: 0.17, BOT: 0.15, SUP: 0.25 };
    const goldWeights: Record<Role, number> = { TOP: 0.21, JGL: 0.18, MID: 0.23, BOT: 0.26, SUP: 0.12 };
    const csPerMin: Record<Role, number> = { TOP: 8.4, JGL: 6.5, MID: 8.9, BOT: 9.4, SUP: 1.3 };
    const visBase: Record<Role, number> = { TOP: 28, JGL: 46, MID: 34, BOT: 32, SUP: 92 };

    return ROLE_ORDER.map((role, idx) => {
      const p = roster.players[role];
      const k = Math.max(0, Math.round(teamKills * killWeights[role] + (won && idx === 3 ? 1 : 0)));
      const d = Math.max(0, Math.round(teamDeaths * deathWeights[role]));
      const a = Math.max(1, Math.round(teamKills * (role === 'SUP' ? 0.78 : role === 'JGL' ? 0.62 : 0.45)));
      const nw = Math.round(teamGold * goldWeights[role]);
      const cs = Math.round(csPerMin[role] * spec.durationMin);
      const vis = Math.round(visBase[role] * (spec.durationMin / 30));
      return {
        id: p.id,
        name: p.name,
        role,
        character: { id: `champ-${picks[role].toLowerCase().replace(/[^a-z0-9]/g, '')}`, name: picks[role] },
        kills: k,
        deaths: d,
        killAssistsGiven: a,
        netWorth: nw,
        money: Math.round(nw * 0.12),
        unitKills: [{ unitName: 'minion', count: cs }],
        creepScore: cs,
        visionScore: vis,
      };
    });
  };

  return {
    id: `${seriesId}-g${spec.seq}`,
    sequenceNumber: spec.seq,
    finished: true,
    draftActions: actions.map((a, idx) => ({
      id: `${seriesId}-g${spec.seq}-da-${idx + 1}`,
      type: a.type,
      sequenceNumber: idx + 1,
      drafter: { id: a.teamId, type: 'team' },
      draftable: { id: `champ-${a.champ.toLowerCase().replace(/[^a-z0-9]/g, '')}`, type: 'character', name: a.champ },
    })),
    teams: [
      {
        id: blueRoster.teamId,
        name: blueRoster.teamName,
        side: 'blue',
        won: spec.winner === 'blue',
        score: spec.winner === 'blue' ? 1 : 0,
        kills: spec.blueKills,
        deaths: spec.redKills,
        netWorth: spec.blueGold,
        structuresDestroyed: { turrets: spec.blueTowers, inhibitors: spec.winner === 'blue' ? 2 : 0 },
        objectives: [
          { type: 'slayDragon', completionCount: spec.blueDragons },
          { type: 'slayVoidgrub', completionCount: spec.blueGrubs },
          { type: 'slayRiftHerald', completionCount: spec.blueHeralds },
          { type: 'slayBaron', completionCount: spec.blueBarons },
          { type: 'destroyTower', completionCount: spec.blueTowers },
        ],
        players: makePlayers(blueRoster, spec.bluePicks, spec.blueKills, spec.redKills, spec.blueGold, spec.winner === 'blue'),
      },
      {
        id: redRoster.teamId,
        name: redRoster.teamName,
        side: 'red',
        won: spec.winner === 'red',
        score: spec.winner === 'red' ? 1 : 0,
        kills: spec.redKills,
        deaths: spec.blueKills,
        netWorth: spec.redGold,
        structuresDestroyed: { turrets: spec.redTowers, inhibitors: spec.winner === 'red' ? 2 : 0 },
        objectives: [
          { type: 'slayDragon', completionCount: spec.redDragons },
          { type: 'slayVoidgrub', completionCount: spec.redGrubs },
          { type: 'slayRiftHerald', completionCount: spec.redHeralds },
          { type: 'slayBaron', completionCount: spec.redBarons },
          { type: 'destroyTower', completionCount: spec.redTowers },
        ],
        players: makePlayers(redRoster, spec.redPicks, spec.redKills, spec.blueKills, spec.redGold, spec.winner === 'red'),
      },
    ],
    macroTelemetry: {
      durationMinutes: spec.durationMin,
      blueGoldDiffAt10: spec.blueGoldDiff[0],
      blueGoldDiffAt15: spec.blueGoldDiff[1],
      blueGoldDiffAt20: spec.blueGoldDiff[2],
      blueGoldDiffEnd: spec.blueGoldDiff[3],
      firstBloodSide: spec.firstBloodSide,
      firstTowerSide: spec.firstTowerSide,
      firstDragonSide: spec.firstDragonSide,
      dragonSoulSide: spec.dragonSoulSide,
      objectiveSetupLeadSec: { blue: spec.setupLeadSec[0], red: spec.setupLeadSec[1] },
      visionScorePerMin: { blue: spec.visionPerMin[0], red: spec.visionPerMin[1] },
      jungleProximity: { blue: spec.blueProx, red: spec.redProx },
    },
  };
}

// Reusable realistic Zone Proximity archetypes
const PROX_TOP_GRUB: ZoneProximity = { topLane: 78, midLane: 66, botLane: 42, grubRiver: 89, drakeRiver: 51, enemyJungle: 68 };
const PROX_BOT_DRAKE: ZoneProximity = { topLane: 38, midLane: 60, botLane: 84, grubRiver: 46, drakeRiver: 88, enemyJungle: 48 };
const PROX_INVADE_FLEX: ZoneProximity = { topLane: 64, midLane: 74, botLane: 62, grubRiver: 76, drakeRiver: 71, enemyJungle: 86 };
const PROX_EARLY_HERALD: ZoneProximity = { topLane: 82, midLane: 71, botLane: 45, grubRiver: 81, drakeRiver: 44, enemyJungle: 62 };
const PROX_BALANCED: ZoneProximity = { topLane: 62, midLane: 68, botLane: 65, grubRiver: 68, drakeRiver: 67, enemyJungle: 61 };

function makeSeries(
  id: string,
  format: 'bo3' | 'bo5',
  tournamentName: string,
  playedAt: string,
  teamA: string,
  teamB: string,
  gameSpecs: GameSpec[]
): GridSeriesState {
  const rA = SAMPLE_ROSTERS[teamA]!;
  const rB = SAMPLE_ROSTERS[teamB]!;
  const games = gameSpecs.map((g) => buildGame(id, g));
  let scoreA = 0;
  let scoreB = 0;
  for (const g of gameSpecs) {
    const winnerName = g.winner === 'blue' ? g.blueTeam : g.redTeam;
    if (winnerName === teamA) scoreA++;
    else scoreB++;
  }
  return {
    id,
    started: true,
    finished: true,
    format,
    tournamentName,
    patch: '25.S2.1',
    playedAt,
    dataOrigin: 'synthetic-sample',
    teams: [
      { id: rA.teamId, name: rA.teamName, score: scoreA, won: scoreA > scoreB },
      { id: rB.teamId, name: rB.teamName, score: scoreB, won: scoreB > scoreA },
    ],
    games,
  };
}

export const SAMPLE_GRID_CORPUS: GridSeriesState[] = [
  // =========================================================================
  // TEAM LIQUID HONDA — 3 Series (8 Games): Strong Blue-Side (+35% delta),
  // Dominant Voidgrubs/Top-River tempo, APA Ziggs/Tristana/Corki/Azir pressure,
  // 54s objective setups, disciplined mid-game snowballs.
  // =========================================================================
  makeSeries('sample-grid-2601', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-09-12T20:00:00Z', 'Team Liquid Honda', 'Cloud9 Kia', [
    {
      seq: 1, blueTeam: 'Team Liquid Honda', redTeam: 'Cloud9 Kia', winner: 'blue', durationMin: 30,
      blueBans: ['Aurora', 'Vi', 'Kalista', 'Rakan', 'Yone'],
      redBans: ['Skarner', 'Rumble', 'Tristana', 'K\'Sante', 'Rell'],
      bluePicks: { TOP: 'Renekton', JGL: 'Sejuani', MID: 'Corki', BOT: 'Varus', SUP: 'Nautilus' },
      redPicks: { TOP: 'Gnar', JGL: 'Wukong', MID: 'Orianna', BOT: 'Kai\'Sa', SUP: 'Alistar' },
      blueKills: 16, redKills: 8, blueGold: 61400, redGold: 53200,
      blueTowers: 9, redTowers: 3, blueDragons: 3, redDragons: 1,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1250, 2900, 4800, 8200], setupLeadSec: [56, 41], visionPerMin: [4.1, 3.6],
      blueProx: PROX_TOP_GRUB, redProx: PROX_BALANCED,
    },
    {
      seq: 2, blueTeam: 'Cloud9 Kia', redTeam: 'Team Liquid Honda', winner: 'blue', durationMin: 33,
      blueBans: ['Skarner', 'Corki', 'Tristana', 'Rumble', 'Maokai'],
      redBans: ['Aurora', 'Kalista', 'Vi', 'Azir', 'Poppy'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Xin Zhao', MID: 'Ahri', BOT: 'Ashe', SUP: 'Braum' },
      redPicks: { TOP: 'Ornn', JGL: 'Viego', MID: 'Taliyah', BOT: 'Ezreal', SUP: 'Karma' },
      blueKills: 15, redKills: 11, blueGold: 66200, redGold: 60100,
      blueTowers: 9, redTowers: 4, blueDragons: 4, redDragons: 1,
      blueGrubs: 3, redGrubs: 3, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'blue',
      blueGoldDiff: [600, 1450, 3100, 6100], setupLeadSec: [48, 51], visionPerMin: [3.9, 3.8],
      blueProx: PROX_BALANCED, redProx: PROX_TOP_GRUB,
    },
    {
      seq: 3, blueTeam: 'Team Liquid Honda', redTeam: 'Cloud9 Kia', winner: 'blue', durationMin: 29,
      blueBans: ['Aurora', 'Kalista', 'K\'Sante', 'Xin Zhao', 'Xayah'],
      redBans: ['Skarner', 'Rumble', 'Tristana', 'Maokai', 'Rell'],
      bluePicks: { TOP: 'Jax', JGL: 'Poppy', MID: 'Azir', BOT: 'Jhin', SUP: 'Leona' },
      redPicks: { TOP: 'Ambessa', JGL: 'Jarvan IV', MID: 'Sylas', BOT: 'Jinx', SUP: 'Renata Glasc' },
      blueKills: 18, redKills: 9, blueGold: 60500, redGold: 52100,
      blueTowers: 10, redTowers: 2, blueDragons: 3, redDragons: 1,
      blueGrubs: 6, redGrubs: 0, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1480, 3200, 5600, 8400], setupLeadSec: [58, 39], visionPerMin: [4.2, 3.5],
      blueProx: PROX_TOP_GRUB, redProx: PROX_BALANCED,
    },
  ]),

  makeSeries('sample-grid-2602', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-09-19T21:00:00Z', 'Team Liquid Honda', '100 Thieves', [
    {
      seq: 1, blueTeam: 'Team Liquid Honda', redTeam: '100 Thieves', winner: 'blue', durationMin: 28,
      blueBans: ['Vi', 'Yone', 'Aurora', 'Rakan', 'Ahri'],
      redBans: ['Skarner', 'Tristana', 'Corki', 'Rumble', 'Nautilus'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Maokai', MID: 'Azir', BOT: 'Varus', SUP: 'Rell' },
      redPicks: { TOP: 'Ambessa', JGL: 'Viego', MID: 'Orianna', BOT: 'Jinx', SUP: 'Lulu' },
      blueKills: 17, redKills: 6, blueGold: 58900, redGold: 49200,
      blueTowers: 9, redTowers: 1, blueDragons: 2, redDragons: 2,
      blueGrubs: 6, redGrubs: 0, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [1650, 3700, 6200, 9700], setupLeadSec: [55, 37], visionPerMin: [4.3, 3.4],
      blueProx: PROX_TOP_GRUB, redProx: PROX_BOT_DRAKE,
    },
    {
      seq: 2, blueTeam: '100 Thieves', redTeam: 'Team Liquid Honda', winner: 'blue', durationMin: 36,
      blueBans: ['Skarner', 'Tristana', 'Maokai', 'Rumble', 'Varus'],
      redBans: ['Vi', 'Aurora', 'Yone', 'Kai\'Sa', 'Rakan'],
      bluePicks: { TOP: 'Gnar', JGL: 'Sejuani', MID: 'Syndra', BOT: 'Aphelios', SUP: 'Thresh'.replace('Thresh', 'Braum') },
      redPicks: { TOP: 'Renekton', JGL: 'Xin Zhao', MID: 'Corki', BOT: 'Kalista', SUP: 'Renata Glasc' },
      blueKills: 16, redKills: 12, blueGold: 71800, redGold: 66900,
      blueTowers: 8, redTowers: 5, blueDragons: 4, redDragons: 1,
      blueGrubs: 2, redGrubs: 4, blueHeralds: 0, redHeralds: 1, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'blue',
      blueGoldDiff: [-900, -450, 1200, 4900], setupLeadSec: [46, 52], visionPerMin: [3.7, 3.9],
      blueProx: PROX_BOT_DRAKE, redProx: PROX_TOP_GRUB,
    },
    {
      seq: 3, blueTeam: 'Team Liquid Honda', redTeam: '100 Thieves', winner: 'blue', durationMin: 31,
      blueBans: ['Yone', 'Aurora', 'Vi', 'Aphelios', 'Jinx'],
      redBans: ['Skarner', 'Tristana', 'Corki', 'Azir', 'Rell'],
      bluePicks: { TOP: 'Rumble', JGL: 'Skarner'.replace('Skarner', 'Wukong'), MID: 'Taliyah', BOT: 'Ashe', SUP: 'Alistar' },
      redPicks: { TOP: 'Ornn', JGL: 'Lee Sin', MID: 'Viktor', BOT: 'Xayah', SUP: 'Rakan' },
      blueKills: 15, redKills: 7, blueGold: 63200, redGold: 55100,
      blueTowers: 9, redTowers: 3, blueDragons: 3, redDragons: 1,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1100, 2600, 4900, 8100], setupLeadSec: [57, 40], visionPerMin: [4.0, 3.5],
      blueProx: PROX_TOP_GRUB, redProx: PROX_BOT_DRAKE,
    },
  ]),

  makeSeries('sample-grid-2603', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-09-26T20:00:00Z', 'FlyQuest', 'Team Liquid Honda', [
    {
      seq: 1, blueTeam: 'Team Liquid Honda', redTeam: 'FlyQuest', winner: 'red', durationMin: 34,
      blueBans: ['Nidalee', 'Zyra', 'Aurora', 'Rakan', 'Yone'],
      redBans: ['Skarner', 'Tristana', 'Rumble', 'Varus', 'Maokai'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Sejuani', MID: 'Azir', BOT: 'Ashe', SUP: 'Braum' },
      redPicks: { TOP: 'Jayce', JGL: 'Ivern', MID: 'Corki', BOT: 'Kai\'Sa', SUP: 'Rell' },
      blueKills: 10, redKills: 16, blueGold: 63100, redGold: 68900,
      blueTowers: 4, redTowers: 9, blueDragons: 2, redDragons: 3,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'red', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [700, 500, -1400, -5800], setupLeadSec: [53, 52], visionPerMin: [4.0, 4.1],
      blueProx: PROX_TOP_GRUB, redProx: PROX_INVADE_FLEX,
    },
    {
      seq: 2, blueTeam: 'FlyQuest', redTeam: 'Team Liquid Honda', winner: 'blue', durationMin: 31,
      blueBans: ['Skarner', 'Tristana', 'Rumble', 'Corki', 'Nautilus'],
      redBans: ['Aurora', 'Nidalee', 'Zyra', 'Vi', 'Jayce'],
      bluePicks: { TOP: 'Gragas', JGL: 'Viego', MID: 'Orianna', BOT: 'Varus', SUP: 'Poppy' },
      redPicks: { TOP: 'Renekton', JGL: 'Maokai', MID: 'Taliyah', BOT: 'Jhin', SUP: 'Leona' },
      blueKills: 18, redKills: 9, blueGold: 64100, redGold: 55800,
      blueTowers: 9, redTowers: 2, blueDragons: 3, redDragons: 1,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1100, 2800, 4900, 8300], setupLeadSec: [54, 49], visionPerMin: [4.2, 3.8],
      blueProx: PROX_INVADE_FLEX, redProx: PROX_TOP_GRUB,
    },
  ]),

  // =========================================================================
  // FLYQUEST — 3 Additional Series (7 Games total w/ above = 9 Games):
  // Red-Side Counter-Pick Masters, Deep Flex Drafts (Bwipo Gragas/Urgot/Jayce,
  // Inspired Zyra/Nidalee/Viego/Skarner), High Enemy-Jungle Invade Proximity,
  // Elite Mid-Game Skirmish Turnarounds!
  // =========================================================================
  makeSeries('sample-grid-2604', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-03T20:00:00Z', 'FlyQuest', 'Cloud9 Kia', [
    {
      seq: 1, blueTeam: 'Cloud9 Kia', redTeam: 'FlyQuest', winner: 'red', durationMin: 32,
      blueBans: ['Zyra', 'Aurora', 'Skarner', 'Poppy', 'Rakan'],
      redBans: ['Kalista', 'Vi', 'Rumble', 'K\'Sante', 'Azir'],
      bluePicks: { TOP: 'Renekton', JGL: 'Sejuani', MID: 'Orianna', BOT: 'Varus', SUP: 'Nautilus' },
      redPicks: { TOP: 'Gragas', JGL: 'Nidalee', MID: 'Yone', BOT: 'Kai\'Sa', SUP: 'Rell' },
      blueKills: 11, redKills: 18, blueGold: 59800, redGold: 66200,
      blueTowers: 4, redTowers: 9, blueDragons: 2, redDragons: 3,
      blueGrubs: 2, redGrubs: 4, blueHeralds: 0, redHeralds: 1, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [-750, -1900, -3600, -6400], setupLeadSec: [44, 53], visionPerMin: [3.7, 4.1],
      blueProx: PROX_BALANCED, redProx: PROX_INVADE_FLEX,
    },
    {
      seq: 2, blueTeam: 'FlyQuest', redTeam: 'Cloud9 Kia', winner: 'red', durationMin: 35,
      blueBans: ['Kalista', 'Vi', 'Aurora', 'Azir', 'Xayah'],
      redBans: ['Zyra', 'Nidalee', 'Yone', 'Skarner', 'Poppy'],
      bluePicks: { TOP: 'Jayce', JGL: 'Wukong', MID: 'Taliyah', BOT: 'Ezreal', SUP: 'Karma' },
      redPicks: { TOP: 'K\'Sante', JGL: 'Xin Zhao', MID: 'Ahri', BOT: 'Jinx', SUP: 'Braum' },
      blueKills: 13, redKills: 17, blueGold: 66400, redGold: 71900,
      blueTowers: 5, redTowers: 9, blueDragons: 2, redDragons: 4,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 2,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'red',
      blueGoldDiff: [900, 1200, -1100, -5500], setupLeadSec: [50, 51], visionPerMin: [4.0, 4.0],
      blueProx: PROX_INVADE_FLEX, redProx: PROX_BALANCED,
    },
    {
      seq: 3, blueTeam: 'Cloud9 Kia', redTeam: 'FlyQuest', winner: 'red', durationMin: 30,
      blueBans: ['Zyra', 'Yone', 'Aurora', 'Nidalee', 'Gragas'],
      redBans: ['Kalista', 'Vi', 'Rumble', 'K\'Sante', 'Braum'],
      bluePicks: { TOP: 'Gnar', JGL: 'Maokai', MID: 'Azir', BOT: 'Ashe', SUP: 'Alistar' },
      redPicks: { TOP: 'Ambessa', JGL: 'Skarner', MID: 'Corki', BOT: 'Xayah', SUP: 'Rakan' },
      blueKills: 9, redKills: 16, blueGold: 55100, redGold: 62800,
      blueTowers: 3, redTowers: 10, blueDragons: 1, redDragons: 3,
      blueGrubs: 3, redGrubs: 3, blueHeralds: 0, redHeralds: 1, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [-600, -2100, -4500, -7700], setupLeadSec: [43, 55], visionPerMin: [3.6, 4.2],
      blueProx: PROX_BALANCED, redProx: PROX_INVADE_FLEX,
    },
  ]),

  makeSeries('sample-grid-2605', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-10T20:00:00Z', 'FlyQuest', 'Shopify Rebellion', [
    {
      seq: 1, blueTeam: 'Shopify Rebellion', redTeam: 'FlyQuest', winner: 'red', durationMin: 29,
      blueBans: ['Zyra', 'Skarner', 'Aurora', 'Rakan', 'Poppy'],
      redBans: ['Vi', 'Renekton', 'Kalista', 'Rumble', 'Nautilus'],
      bluePicks: { TOP: 'Aatrox', JGL: 'Lee Sin', MID: 'Ahri', BOT: 'Jhin', SUP: 'Leona' },
      redPicks: { TOP: 'Camille', JGL: 'Sejuani', MID: 'Galio', BOT: 'Kai\'Sa', SUP: 'Rell' },
      blueKills: 10, redKills: 19, blueGold: 52300, redGold: 60400,
      blueTowers: 3, redTowers: 9, blueDragons: 1, redDragons: 3,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [650, -800, -4100, -8100], setupLeadSec: [36, 54], visionPerMin: [3.2, 4.1],
      blueProx: PROX_EARLY_HERALD, redProx: PROX_INVADE_FLEX,
    },
    {
      seq: 2, blueTeam: 'FlyQuest', redTeam: 'Shopify Rebellion', winner: 'blue', durationMin: 27,
      blueBans: ['Vi', 'Renekton', 'Rumble', 'Lee Sin', 'Ahri'],
      redBans: ['Zyra', 'Aurora', 'Skarner', 'Camille', 'Galio'],
      bluePicks: { TOP: 'Jax', JGL: 'Viego', MID: 'Orianna', BOT: 'Varus', SUP: 'Neeko' },
      redPicks: { TOP: 'Gnar', JGL: 'Xin Zhao', MID: 'Taliyah', BOT: 'Ashe', SUP: 'Alistar' },
      blueKills: 20, redKills: 7, blueGold: 57600, redGold: 47900,
      blueTowers: 10, redTowers: 2, blueDragons: 3, redDragons: 1,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1500, 3900, 6800, 9700], setupLeadSec: [55, 35], visionPerMin: [4.3, 3.1],
      blueProx: PROX_INVADE_FLEX, redProx: PROX_EARLY_HERALD,
    },
  ]),

  // =========================================================================
  // 100 THIEVES — 3 Additional Series (6 Games + 3 above = 9 Games):
  // Bot-Side Scaling & Dragon-Soul Priority, Weak @10 Gold Curve (-1000g),
  // VERY NARROW Jungle (River: Vi/Viego/Lee Sin) & Mid (Quid: Orianna/Yone/Syndra)
  // Fearless pools -> Prime target for Fearless Pool Pinch alerts!
  // =========================================================================
  makeSeries('sample-grid-2606', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-12T22:00:00Z', '100 Thieves', 'Cloud9 Kia', [
    {
      seq: 1, blueTeam: '100 Thieves', redTeam: 'Cloud9 Kia', winner: 'blue', durationMin: 37,
      blueBans: ['Skarner', 'Rumble', 'Kalista', 'Azir', 'Poppy'],
      redBans: ['Vi', 'Yone', 'Aurora', 'Jinx', 'Rakan'],
      bluePicks: { TOP: 'Ambessa', JGL: 'Viego', MID: 'Orianna', BOT: 'Aphelios', SUP: 'Lulu' },
      redPicks: { TOP: 'Renekton', JGL: 'Xin Zhao', MID: 'Ahri', BOT: 'Varus', SUP: 'Nautilus' },
      blueKills: 15, redKills: 13, blueGold: 73100, redGold: 68200,
      blueTowers: 9, redTowers: 6, blueDragons: 4, redDragons: 1,
      blueGrubs: 1, redGrubs: 5, blueHeralds: 0, redHeralds: 1, blueBarons: 1, redBarons: 1,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'blue',
      blueGoldDiff: [-1300, -1600, 700, 4900], setupLeadSec: [45, 47], visionPerMin: [3.6, 3.8],
      blueProx: PROX_BOT_DRAKE, redProx: PROX_TOP_GRUB,
    },
    {
      seq: 2, blueTeam: 'Cloud9 Kia', redTeam: '100 Thieves', winner: 'blue', durationMin: 28,
      blueBans: ['Vi', 'Yone', 'Orianna', 'Aphelios', 'Lulu'],
      redBans: ['Skarner', 'Rumble', 'Aurora', 'Kalista', 'Rell'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Maokai', MID: 'Corki', BOT: 'Ashe', SUP: 'Braum' },
      redPicks: { TOP: 'Aatrox', JGL: 'Lee Sin', MID: 'Syndra', BOT: 'Zeri', SUP: 'Rakan' },
      blueKills: 17, redKills: 7, blueGold: 58400, redGold: 49300,
      blueTowers: 9, redTowers: 2, blueDragons: 2, redDragons: 2,
      blueGrubs: 6, redGrubs: 0, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [1450, 3400, 5900, 9100], setupLeadSec: [50, 38], visionPerMin: [4.0, 3.3],
      blueProx: PROX_TOP_GRUB, redProx: PROX_BOT_DRAKE,
    },
    {
      seq: 3, blueTeam: '100 Thieves', redTeam: 'Cloud9 Kia', winner: 'red', durationMin: 31,
      blueBans: ['Skarner', 'Rumble', 'Corki', 'Maokai', 'Kalista'],
      redBans: ['Vi', 'Yone', 'Orianna', 'Syndra', 'Viego'],
      bluePicks: { TOP: 'Jax', JGL: 'Nocturne', MID: 'Viktor', BOT: 'Jinx', SUP: 'Tahm Kench' },
      redPicks: { TOP: 'Gnar', JGL: 'Wukong', MID: 'Aurora', BOT: 'Kai\'Sa', SUP: 'Rell' },
      blueKills: 9, redKills: 18, blueGold: 55900, redGold: 64200,
      blueTowers: 3, redTowers: 10, blueDragons: 2, redDragons: 2,
      blueGrubs: 1, redGrubs: 5, blueHeralds: 0, redHeralds: 1, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [-1550, -3100, -5400, -8300], setupLeadSec: [40, 51], visionPerMin: [3.4, 4.0],
      blueProx: PROX_BOT_DRAKE, redProx: PROX_BALANCED,
    },
  ]),

  makeSeries('sample-grid-2607', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-17T21:00:00Z', '100 Thieves', 'Shopify Rebellion', [
    {
      seq: 1, blueTeam: '100 Thieves', redTeam: 'Shopify Rebellion', winner: 'blue', durationMin: 38,
      blueBans: ['Renekton', 'Rumble', 'Skarner', 'Ahri', 'Leona'],
      redBans: ['Vi', 'Yone', 'Aurora', 'Aphelios', 'Rakan'],
      bluePicks: { TOP: 'Ambessa', JGL: 'Viego', MID: 'Orianna', BOT: 'Jinx', SUP: 'Lulu' },
      redPicks: { TOP: 'Gnar', JGL: 'Lee Sin', MID: 'Taliyah', BOT: 'Varus', SUP: 'Nautilus' },
      blueKills: 18, redKills: 14, blueGold: 75400, redGold: 69800,
      blueTowers: 9, redTowers: 5, blueDragons: 4, redDragons: 1,
      blueGrubs: 1, redGrubs: 5, blueHeralds: 0, redHeralds: 1, blueBarons: 2, redBarons: 0,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'blue',
      blueGoldDiff: [-1400, -1800, 900, 5600], setupLeadSec: [44, 38], visionPerMin: [3.7, 3.2],
      blueProx: PROX_BOT_DRAKE, redProx: PROX_EARLY_HERALD,
    },
    {
      seq: 2, blueTeam: 'Shopify Rebellion', redTeam: '100 Thieves', winner: 'red', durationMin: 35,
      blueBans: ['Vi', 'Yone', 'Orianna', 'Jinx', 'Viego'],
      redBans: ['Renekton', 'Rumble', 'Skarner', 'Kalista', 'Rell'],
      bluePicks: { TOP: 'Jayce', JGL: 'Xin Zhao', MID: 'LeBlanc', BOT: 'Ashe', SUP: 'Braum' },
      redPicks: { TOP: 'Ornn', JGL: 'Sejuani', MID: 'Syndra', BOT: 'Aphelios', SUP: 'Renata Glasc' },
      blueKills: 14, redKills: 16, blueGold: 66200, redGold: 71100,
      blueTowers: 5, redTowers: 8, blueDragons: 1, redDragons: 4,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'red',
      blueGoldDiff: [1350, 1750, -600, -4900], setupLeadSec: [37, 46], visionPerMin: [3.1, 3.6],
      blueProx: PROX_EARLY_HERALD, redProx: PROX_BOT_DRAKE,
    },
  ]),

  // =========================================================================
  // SHOPIFY REBELLION — 3 Additional Series (6 Games + 4 above = 10 Games):
  // High Early-Game First Blood + First Tower + Herald aggression, strong @10
  // (+1050g avg), sharp mid/late collapse (-3200g end), low vision/min (3.15),
  // late objective setups (~36s vs 52s top teams).
  // =========================================================================
  makeSeries('sample-grid-2608', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-19T20:00:00Z', 'Shopify Rebellion', 'Cloud9 Kia', [
    {
      seq: 1, blueTeam: 'Shopify Rebellion', redTeam: 'Cloud9 Kia', winner: 'blue', durationMin: 28,
      blueBans: ['Skarner', 'Kalista', 'Aurora', 'Azir', 'Braum'],
      redBans: ['Vi', 'Rumble', 'Renekton', 'Ahri', 'Nautilus'],
      bluePicks: { TOP: 'Jayce', JGL: 'Xin Zhao', MID: 'LeBlanc', BOT: 'Varus', SUP: 'Karma' },
      redPicks: { TOP: 'Ornn', JGL: 'Maokai', MID: 'Viktor', BOT: 'Jinx', SUP: 'Alistar' },
      blueKills: 19, redKills: 8, blueGold: 59100, redGold: 50400,
      blueTowers: 10, redTowers: 2, blueDragons: 3, redDragons: 1,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1850, 4100, 6200, 8700], setupLeadSec: [41, 45], visionPerMin: [3.4, 3.7],
      blueProx: PROX_EARLY_HERALD, redProx: PROX_BALANCED,
    },
    {
      seq: 2, blueTeam: 'Cloud9 Kia', redTeam: 'Shopify Rebellion', winner: 'blue', durationMin: 34,
      blueBans: ['Renekton', 'LeBlanc', 'Vi', 'Jayce', 'Rumble'],
      redBans: ['Skarner', 'Aurora', 'Kalista', 'Azir', 'Rell'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Sejuani', MID: 'Orianna', BOT: 'Xayah', SUP: 'Rakan' },
      redPicks: { TOP: 'Aatrox', JGL: 'Lee Sin', MID: 'Ahri', BOT: 'Jhin', SUP: 'Leona' },
      blueKills: 17, redKills: 12, blueGold: 68900, redGold: 62100,
      blueTowers: 9, redTowers: 4, blueDragons: 4, redDragons: 1,
      blueGrubs: 2, redGrubs: 4, blueHeralds: 0, redHeralds: 1, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'blue',
      blueGoldDiff: [-950, -400, 2100, 6800], setupLeadSec: [52, 35], visionPerMin: [4.1, 3.1],
      blueProx: PROX_BALANCED, redProx: PROX_EARLY_HERALD,
    },
    {
      seq: 3, blueTeam: 'Shopify Rebellion', redTeam: 'Cloud9 Kia', winner: 'red', durationMin: 33,
      blueBans: ['Skarner', 'Aurora', 'K\'Sante', 'Orianna', 'Rakan'],
      redBans: ['Vi', 'Renekton', 'Jayce', 'LeBlanc', 'Rumble'],
      bluePicks: { TOP: 'Gnar', JGL: 'Jarvan IV', MID: 'Taliyah', BOT: 'Miss Fortune', SUP: 'Nautilus' },
      redPicks: { TOP: 'Jax', JGL: 'Poppy', MID: 'Azir', BOT: 'Kai\'Sa', SUP: 'Rell' },
      blueKills: 11, redKills: 18, blueGold: 59400, redGold: 66800,
      blueTowers: 4, redTowers: 9, blueDragons: 1, redDragons: 3,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [1100, 900, -2400, -7400], setupLeadSec: [34, 51], visionPerMin: [3.1, 4.0],
      blueProx: PROX_EARLY_HERALD, redProx: PROX_BALANCED,
    },
  ]),

  // =========================================================================
  // PLAYOFFS Bo5 SERIES (Fearless Draft Showcase — 4 Games & 5 Games)
  // =========================================================================
  makeSeries('sample-grid-2609', 'bo5', 'LTA North Playoffs — Hard Fearless Bo5 (Synthetic Sample)', '2026-10-25T19:00:00Z', 'Team Liquid Honda', 'FlyQuest', [
    {
      seq: 1, blueTeam: 'Team Liquid Honda', redTeam: 'FlyQuest', winner: 'blue', durationMin: 31,
      blueBans: ['Zyra', 'Aurora', 'Yone', 'Nidalee', 'Poppy'],
      redBans: ['Skarner', 'Tristana', 'Rumble', 'Corki', 'Rell'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Sejuani', MID: 'Azir', BOT: 'Varus', SUP: 'Nautilus' },
      redPicks: { TOP: 'Gnar', JGL: 'Vi', MID: 'Orianna', BOT: 'Kai\'Sa', SUP: 'Rakan' },
      blueKills: 15, redKills: 9, blueGold: 62800, redGold: 56200,
      blueTowers: 9, redTowers: 3, blueDragons: 3, redDragons: 1,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1150, 2600, 4200, 6600], setupLeadSec: [56, 51], visionPerMin: [4.2, 4.0],
      blueProx: PROX_TOP_GRUB, redProx: PROX_INVADE_FLEX,
    },
    {
      seq: 2, blueTeam: 'FlyQuest', redTeam: 'Team Liquid Honda', winner: 'blue', durationMin: 30,
      blueBans: ['Skarner', 'Tristana', 'Rumble', 'Maokai', 'Kalista'],
      redBans: ['Aurora', 'Zyra', 'Yone', 'Nidalee', 'Jayce'],
      bluePicks: { TOP: 'Gragas', JGL: 'Viego', MID: 'Corki', BOT: 'Ashe', SUP: 'Poppy' },
      redPicks: { TOP: 'Renekton', JGL: 'Xin Zhao', MID: 'Taliyah', BOT: 'Ezreal', SUP: 'Karma' },
      blueKills: 17, redKills: 10, blueGold: 62100, redGold: 54900,
      blueTowers: 9, redTowers: 2, blueDragons: 3, redDragons: 1,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [950, 2400, 4600, 7200], setupLeadSec: [54, 49], visionPerMin: [4.2, 3.8],
      blueProx: PROX_INVADE_FLEX, redProx: PROX_TOP_GRUB,
    },
    {
      seq: 3, blueTeam: 'Team Liquid Honda', redTeam: 'FlyQuest', winner: 'red', durationMin: 34,
      blueBans: ['Aurora', 'Zyra', 'Yone', 'Nidalee', 'Camille'],
      redBans: ['Skarner', 'Tristana', 'Rumble', 'Maokai', 'Wukong'],
      bluePicks: { TOP: 'Jax', JGL: 'Jarvan IV', MID: 'Ahri', BOT: 'Jhin', SUP: 'Leona' },
      redPicks: { TOP: 'Ambessa', JGL: 'Ivern', MID: 'Galio', BOT: 'Xayah', SUP: 'Alistar' },
      blueKills: 12, redKills: 17, blueGold: 64100, redGold: 69900,
      blueTowers: 4, redTowers: 9, blueDragons: 2, redDragons: 3,
      blueGrubs: 4, redGrubs: 2, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [800, 900, -1800, -5800], setupLeadSec: [52, 55], visionPerMin: [3.9, 4.3],
      blueProx: PROX_TOP_GRUB, redProx: PROX_INVADE_FLEX,
    },
    {
      seq: 4, blueTeam: 'FlyQuest', redTeam: 'Team Liquid Honda', winner: 'blue', durationMin: 33,
      blueBans: ['Skarner', 'Tristana', 'Rumble', 'Smolder', 'Braum'],
      redBans: ['Aurora', 'Zyra', 'Yone', 'Nidalee', 'Syndra'],
      bluePicks: { TOP: 'Jayce', JGL: 'Nocturne', MID: 'Viktor', BOT: 'Jinx', SUP: 'Renata Glasc' },
      redPicks: { TOP: 'Ornn', JGL: 'Lee Sin', MID: 'Sylas', BOT: 'Miss Fortune', SUP: 'Rell' },
      blueKills: 18, redKills: 11, blueGold: 67900, redGold: 60200,
      blueTowers: 10, redTowers: 3, blueDragons: 4, redDragons: 1,
      blueGrubs: 3, redGrubs: 3, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'red', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'blue',
      blueGoldDiff: [400, 2100, 4800, 7700], setupLeadSec: [56, 48], visionPerMin: [4.2, 3.8],
      blueProx: PROX_INVADE_FLEX, redProx: PROX_TOP_GRUB,
    },
  ]),

  // Extra series so all 4 rival teams + Cloud9 have rich multi-series sample depth (12 series total)
  makeSeries('sample-grid-2610', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-27T20:00:00Z', 'Cloud9 Kia', 'Shopify Rebellion', [
    {
      seq: 1, blueTeam: 'Cloud9 Kia', redTeam: 'Shopify Rebellion', winner: 'blue', durationMin: 29,
      blueBans: ['Vi', 'Renekton', 'Jayce', 'LeBlanc', 'Rumble'],
      redBans: ['Skarner', 'Aurora', 'Kalista', 'Azir', 'Poppy'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Wukong', MID: 'Orianna', BOT: 'Varus', SUP: 'Rell' },
      redPicks: { TOP: 'Aatrox', JGL: 'Xin Zhao', MID: 'Ahri', BOT: 'Ashe', SUP: 'Nautilus' },
      blueKills: 18, redKills: 9, blueGold: 61200, redGold: 52600,
      blueTowers: 9, redTowers: 3, blueDragons: 3, redDragons: 1,
      blueGrubs: 3, redGrubs: 3, blueHeralds: 0, redHeralds: 1, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [-700, 1100, 4300, 8600], setupLeadSec: [50, 36], visionPerMin: [4.0, 3.1],
      blueProx: PROX_BALANCED, redProx: PROX_EARLY_HERALD,
    },
    {
      seq: 2, blueTeam: 'Shopify Rebellion', redTeam: 'Cloud9 Kia', winner: 'red', durationMin: 32,
      blueBans: ['Skarner', 'Aurora', 'Kalista', 'Orianna', 'Rell'],
      redBans: ['Vi', 'Renekton', 'Jayce', 'LeBlanc', 'Xin Zhao'],
      bluePicks: { TOP: 'Gnar', JGL: 'Lee Sin', MID: 'Taliyah', BOT: 'Jhin', SUP: 'Leona' },
      redPicks: { TOP: 'Rumble', JGL: 'Maokai', MID: 'Corki', BOT: 'Kai\'Sa', SUP: 'Rakan' },
      blueKills: 11, redKills: 17, blueGold: 58300, redGold: 65100,
      blueTowers: 4, redTowers: 9, blueDragons: 1, redDragons: 3,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [1250, 600, -2900, -6800], setupLeadSec: [35, 51], visionPerMin: [3.0, 4.0],
      blueProx: PROX_EARLY_HERALD, redProx: PROX_BALANCED,
    },
  ]),

  makeSeries('sample-grid-2611', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-10-29T21:00:00Z', 'Team Liquid Honda', 'Shopify Rebellion', [
    {
      seq: 1, blueTeam: 'Team Liquid Honda', redTeam: 'Shopify Rebellion', winner: 'blue', durationMin: 27,
      blueBans: ['Vi', 'Renekton', 'LeBlanc', 'Jayce', 'Rumble'],
      redBans: ['Skarner', 'Tristana', 'Corki', 'Azir', 'Maokai'],
      bluePicks: { TOP: 'K\'Sante', JGL: 'Sejuani', MID: 'Taliyah', BOT: 'Varus', SUP: 'Rell' },
      redPicks: { TOP: 'Gnar', JGL: 'Xin Zhao', MID: 'Ahri', BOT: 'Ashe', SUP: 'Nautilus' },
      blueKills: 19, redKills: 7, blueGold: 58200, redGold: 47800,
      blueTowers: 10, redTowers: 1, blueDragons: 3, redDragons: 0,
      blueGrubs: 6, redGrubs: 0, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1550, 3900, 7100, 10400], setupLeadSec: [58, 34], visionPerMin: [4.3, 3.0],
      blueProx: PROX_TOP_GRUB, redProx: PROX_EARLY_HERALD,
    },
    {
      seq: 2, blueTeam: 'Shopify Rebellion', redTeam: 'Team Liquid Honda', winner: 'red', durationMin: 31,
      blueBans: ['Skarner', 'Tristana', 'Rumble', 'Varus', 'Sejuani'],
      redBans: ['Vi', 'Renekton', 'LeBlanc', 'Jayce', 'Nautilus'],
      bluePicks: { TOP: 'Aatrox', JGL: 'Jarvan IV', MID: 'Syndra', BOT: 'Jhin', SUP: 'Leona' },
      redPicks: { TOP: 'Ornn', JGL: 'Poppy', MID: 'Corki', BOT: 'Kalista', SUP: 'Renata Glasc' },
      blueKills: 10, redKills: 16, blueGold: 56100, redGold: 62900,
      blueTowers: 3, redTowers: 9, blueDragons: 1, redDragons: 3,
      blueGrubs: 3, redGrubs: 3, blueHeralds: 1, redHeralds: 0, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'red', dragonSoulSide: 'none',
      blueGoldDiff: [900, 300, -2600, -6800], setupLeadSec: [36, 53], visionPerMin: [3.1, 4.0],
      blueProx: PROX_EARLY_HERALD, redProx: PROX_TOP_GRUB,
    },
  ]),

  makeSeries('sample-grid-2612', 'bo3', 'LTA North Split 2 (Synthetic Sample)', '2026-11-01T21:00:00Z', 'FlyQuest', '100 Thieves', [
    {
      seq: 1, blueTeam: '100 Thieves', redTeam: 'FlyQuest', winner: 'red', durationMin: 31,
      blueBans: ['Zyra', 'Skarner', 'Aurora', 'Poppy', 'Rakan'],
      redBans: ['Vi', 'Yone', 'Orianna', 'Aphelios', 'Lulu'],
      bluePicks: { TOP: 'Ambessa', JGL: 'Viego', MID: 'Syndra', BOT: 'Jinx', SUP: 'Braum' },
      redPicks: { TOP: 'Gragas', JGL: 'Nidalee', MID: 'Corki', BOT: 'Varus', SUP: 'Karma' },
      blueKills: 9, redKills: 17, blueGold: 55400, redGold: 63200,
      blueTowers: 3, redTowers: 9, blueDragons: 2, redDragons: 2,
      blueGrubs: 1, redGrubs: 5, blueHeralds: 0, redHeralds: 1, blueBarons: 0, redBarons: 1,
      firstBloodSide: 'red', firstTowerSide: 'red', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [-1400, -2900, -5100, -7800], setupLeadSec: [41, 55], visionPerMin: [3.5, 4.2],
      blueProx: PROX_BOT_DRAKE, redProx: PROX_INVADE_FLEX,
    },
    {
      seq: 2, blueTeam: 'FlyQuest', redTeam: '100 Thieves', winner: 'blue', durationMin: 29,
      blueBans: ['Vi', 'Yone', 'Orianna', 'Viego', 'Jinx'],
      redBans: ['Zyra', 'Aurora', 'Skarner', 'Nidalee', 'Corki'],
      bluePicks: { TOP: 'Jayce', JGL: 'Wukong', MID: 'Taliyah', BOT: 'Kai\'Sa', SUP: 'Rell' },
      redPicks: { TOP: 'Gnar', JGL: 'Lee Sin', MID: 'Viktor', BOT: 'Aphelios', SUP: 'Renata Glasc' },
      blueKills: 19, redKills: 8, blueGold: 61500, redGold: 52100,
      blueTowers: 10, redTowers: 2, blueDragons: 3, redDragons: 1,
      blueGrubs: 5, redGrubs: 1, blueHeralds: 1, redHeralds: 0, blueBarons: 1, redBarons: 0,
      firstBloodSide: 'blue', firstTowerSide: 'blue', firstDragonSide: 'blue', dragonSoulSide: 'none',
      blueGoldDiff: [1500, 3400, 6100, 9400], setupLeadSec: [54, 39], visionPerMin: [4.2, 3.4],
      blueProx: PROX_INVADE_FLEX, redProx: PROX_BOT_DRAKE,
    },
  ]),
];
