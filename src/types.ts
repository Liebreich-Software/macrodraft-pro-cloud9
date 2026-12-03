/**
 * MacroDraft Pro — Core Domain & GRID Esports Data Types
 *
 * Aligns with official GRID Open Access GraphQL schemas:
 *  - Central Data API:  https://api-op.grid.gg/central-data/graphql
 *  - Series State API:  https://api-op.grid.gg/live-data-feed/series-state/graphql
 *  - Auth header:       x-api-key
 *
 * Fields specific to minute-by-minute event aggregation (e.g. goldDiffAt10,
 * jungle proximity zones) are cleanly separated under `macroTelemetry` so
 * raw GRID Series State JSON snapshots ingest cleanly even when timeline
 * event feeds are omitted.
 */

export type Role = 'TOP' | 'JGL' | 'MID' | 'BOT' | 'SUP';
export type Side = 'blue' | 'red';
export type DraftActionType = 'ban' | 'pick';
export type FearlessMode = 'hard' | 'soft' | 'standard';
export type CompArchetype =
  | 'Front-to-Back'
  | 'Dive / Pick'
  | 'Poke / Siege'
  | 'Split-Push 1-3-1'
  | 'Protect-the-Carry';

export type DataOrigin = 'synthetic-sample' | 'grid-json-upload' | 'grid-live-api';

// ============================================================================
// 1. Official GRID GraphQL Series State Schema Interfaces
// ============================================================================

export interface GridDraftActor {
  id: string;
  type: 'team' | 'player' | string;
}

export interface GridDraftable {
  id: string;
  type: 'character' | 'champion' | string;
  name: string;
}

export interface GridDraftAction {
  id?: string;
  type: 'ban' | 'pick' | 'BAN' | 'PICK';
  sequenceNumber: string | number;
  drafter: GridDraftActor;
  draftable: GridDraftable;
}

export interface GridObjectiveState {
  id?: string;
  type: string; // e.g. 'slayDragon', 'slayBaron', 'slayRiftHerald', 'slayVoidgrub', 'destroyTower', 'firstBlood', 'firstTower'
  completionCount: number;
}

export interface GridUnitKill {
  unitName: string;
  count: number;
}

export interface GridPlayerStateGame {
  id: string;
  name: string;
  role?: Role;
  character?: {
    id?: string;
    name: string;
  };
  championName?: string; // Alternate flat alias seen in some GRID exports
  kills: number;
  deaths: number;
  killAssistsGiven?: number;
  assists?: number;
  netWorth?: number;
  money?: number;
  experiencePoints?: number;
  unitKills?: GridUnitKill[];
  creepScore?: number;
  visionScore?: number;
}

export interface GridTeamStateGame {
  id: string;
  name: string;
  side?: Side | 'BLUE' | 'RED';
  won?: boolean;
  score?: number;
  kills?: number;
  deaths?: number;
  netWorth?: number;
  money?: number;
  structuresDestroyed?: number | { turrets?: number; inhibitors?: number };
  objectives?: GridObjectiveState[];
  players: GridPlayerStateGame[];
}

export interface GridMacroTelemetryExtension {
  durationMinutes: number;
  blueGoldDiffAt10: number;
  blueGoldDiffAt15: number;
  blueGoldDiffAt20: number;
  blueGoldDiffEnd: number;
  firstBloodSide: Side;
  firstTowerSide: Side;
  firstDragonSide: Side;
  dragonSoulSide: Side | 'none';
  objectiveSetupLeadSec: {
    blue: number; // Average seconds prior to spawn with >=3 members + vision
    red: number;
  };
  visionScorePerMin: {
    blue: number;
    red: number;
  };
  jungleProximity: {
    blue: ZoneProximity;
    red: ZoneProximity;
  };
}

export interface ZoneProximity {
  topLane: number;     // 0..100 normalized intensity
  midLane: number;
  botLane: number;
  grubRiver: number;   // Top-side river / Baron / Voidgrubs pit
  drakeRiver: number;  // Bot-side river / Dragon pit
  enemyJungle: number; // Deep invade / vision denial intensity
}

export interface GridGameState {
  id: string;
  sequenceNumber: number;
  finished: boolean;
  draftActions?: GridDraftAction[];
  teams: GridTeamStateGame[];
  macroTelemetry?: GridMacroTelemetryExtension;
}

export interface GridSeriesState {
  id: string;
  started?: boolean;
  finished?: boolean;
  format?: 'bo1' | 'bo3' | 'bo5' | string;
  tournamentName?: string;
  patch?: string;
  playedAt?: string;
  dataOrigin?: DataOrigin;
  teams?: Array<{
    id: string;
    name: string;
    won?: boolean;
    score?: number;
  }>;
  games: GridGameState[];
}

export interface GridGraphQLSeriesStateResponse {
  data?: {
    seriesState?: GridSeriesState;
  };
  errors?: Array<{ message: string }>;
}

// ============================================================================
// 2. Normalized Internal Match / Series Model (Output of gridAdapter)
// ============================================================================

export interface NormalizedPlayerGame {
  playerId: string;
  playerName: string;
  role: Role;
  champion: string;
  kills: number;
  deaths: number;
  assists: number;
  gold: number;
  cs: number;
  visionScore: number;
}

export interface NormalizedTeamGame {
  teamId: string;
  teamName: string;
  side: Side;
  won: boolean;
  kills: number;
  deaths: number;
  gold: number;
  towers: number;
  dragons: number;
  barons: number;
  voidgrubs: number;
  heralds: number;
  firstBlood: boolean;
  firstTower: boolean;
  firstDragon: boolean;
  dragonSoul: boolean;
  objectiveSetupLeadSec: number;
  visionScorePerMin: number;
  goldDiffAt10: number;
  goldDiffAt15: number;
  goldDiffAt20: number;
  goldDiffEnd: number;
  jungleProximity: ZoneProximity;
  players: NormalizedPlayerGame[];
}

export interface NormalizedDraftAction {
  sequenceNumber: number;
  type: DraftActionType;
  side: Side;
  teamId: string;
  champion: string;
}

export interface NormalizedGame {
  gameId: string;
  seriesId: string;
  sequenceNumber: number;
  durationMinutes: number;
  patch: string;
  tournamentName: string;
  playedAt: string;
  dataOrigin: DataOrigin;
  draftActions: NormalizedDraftAction[];
  blue: NormalizedTeamGame;
  red: NormalizedTeamGame;
}

export interface NormalizedSeries {
  seriesId: string;
  format: 'bo1' | 'bo3' | 'bo5';
  tournamentName: string;
  patch: string;
  playedAt: string;
  dataOrigin: DataOrigin;
  teams: [string, string];
  games: NormalizedGame[];
}

export interface GridIngestResult {
  ok: boolean;
  series: NormalizedSeries[];
  warnings: string[];
  errors: string[];
}

// ============================================================================
// 3. Champion Knowledge Base & Draft Engine Types
// ============================================================================

export interface ChampionProfile {
  name: string;
  roles: Role[]; // Primary role first, flex roles after
  damageType: 'AD' | 'AP' | 'HYBRID' | 'TANK';
  apRatio: number; // 0..1 magic damage contribution
  adRatio: number; // 0..1 physical damage contribution
  engage: number;    // 0..10
  frontline: number; // 0..10
  waveclear: number; // 0..10
  peel: number;      // 0..10
  early: number;     // 0..10
  mid: number;       // 0..10
  late: number;      // 0..10
  archetypes: CompArchetype[];
  counters: string[];  // Champions this champion strongly counters
  synergies: string[]; // Champions with strong combo/draft synergy
  metaTier: 'S+' | 'S' | 'A' | 'B';
}

export interface PlayerPoolEntry {
  champion: string;
  games: number;
  wins: number;
  winRate: number;
  kda: number;
  avgGoldDiffProxy: number;
  banCountAgainst: number;
  presencePct: number;
}

export interface PlayerScoutingProfile {
  playerName: string;
  role: Role;
  gamesPlayed: number;
  uniqueChampions: number;
  kda: number;
  avgCsPerMin: number;
  goldSharePct: number;
  pool: PlayerPoolEntry[];
  fearlessResilienceScore: number; // 0..100
  pinchAlert: string | null;
}

export interface OpponentMacroReport {
  teamName: string;
  dataOrigin: DataOrigin;
  seriesCount: number;
  gamesPlayed: number;
  wins: number;
  winRate: number;
  blueGames: number;
  blueWinRate: number;
  redGames: number;
  redWinRate: number;
  sideWinDelta: number; // blueWinRate - redWinRate (percentage points)
  recommendedSideForUs: Side;
  sideSelectionReason: string;
  firstBloodRate: number;
  firstTowerRate: number;
  firstDragonRate: number;
  dragonSoulRate: number;
  avgVoidgrubs: number;
  grubMajorityRate: number; // >= 4 voidgrubs
  heraldRate: number;
  avgBarons: number;
  avgDurationMinutes: number;
  avgObjectiveSetupLeadSec: number;
  avgVisionScorePerMin: number;
  goldCurve: {
    at10: number;
    at15: number;
    at20: number;
    end: number;
  };
  blueGoldCurve: {
    at10: number;
    at15: number;
    at20: number;
    end: number;
  };
  redGoldCurve: {
    at10: number;
    at15: number;
    at20: number;
    end: number;
  };
  jungleProximity: ZoneProximity;
  topBanTargets: Array<{
    champion: string;
    role: Role;
    games: number;
    winRate: number;
    bannedAgainstCount: number;
    flexCount: number;
    threatScore: number;
    reason: string;
  }>;
  players: PlayerScoutingProfile[];
  macroIdentityTags: string[];
  coachExploits: string[];
}

// ============================================================================
// 4. Live Fearless Draft State Machine Types
// ============================================================================

export interface DraftTurn {
  index: number; // 0..19
  phase: 'Ban Phase 1' | 'Pick Phase 1' | 'Ban Phase 2' | 'Pick Phase 2';
  side: Side;
  action: DraftActionType;
  slotLabel: string; // e.g., 'BB1', 'RB1', 'B1', 'R1', ...
}

export interface DraftPick {
  champion: string;
  assignedRole: Role;
  slotLabel: string;
  turnIndex: number;
  isFlexAmbiguous: boolean;
}

export interface CompletedFearlessGame {
  gameNumber: number;
  winner: Side | null;
  bluePicks: string[];
  redPicks: string[];
  blueBans: string[];
  redBans: string[];
}

export interface DraftState {
  ourSide: Side;
  ourTeamName: string;
  opponentTeamName: string;
  fearlessMode: FearlessMode;
  seriesFormat: 'bo3' | 'bo5';
  currentGameNumber: number;
  currentTurnIndex: number; // 0..20 (20 = draft complete)
  blueBans: string[];
  redBans: string[];
  bluePicks: DraftPick[];
  redPicks: DraftPick[];
  history: Array<{
    turnIndex: number;
    side: Side;
    action: DraftActionType;
    champion: string;
    assignedRole?: Role;
  }>;
  previousGames: CompletedFearlessGame[];
}

export interface DraftRecommendation {
  champion: string;
  suggestedRole: Role;
  action: DraftActionType;
  totalScore: number; // 0..100
  breakdown: {
    opponentThreat: number;
    counterDelta: number;
    compSynergy: number;
    balanceFill: number;
    flexValue: number;
    fearlessPinch: number;
  };
  tags: string[];
  rationale: string;
}

export interface TeamCompMetrics {
  early: number;     // 0..100
  mid: number;       // 0..100
  late: number;      // 0..100
  engage: number;    // 0..100
  frontline: number; // 0..100
  waveclear: number; // 0..100
  apSharePct: number;
  adSharePct: number;
  primaryArchetype: CompArchetype;
  flexAmbiguityCount: number;
  warnings: string[];
}

export interface FearlessPinchWarning {
  role: Role;
  playerName: string;
  remainingProvenChampions: string[];
  lockedChampions: string[];
  severity: 'critical' | 'watch' | 'safe';
  summary: string;
}

export interface DraftEvaluation {
  ourMetrics: TeamCompMetrics;
  enemyMetrics: TeamCompMetrics;
  recommendations: DraftRecommendation[];
  fearlessPinchAlerts: FearlessPinchWarning[];
  winConditionBrief: string[];
  computationTimeMs: number;
}
