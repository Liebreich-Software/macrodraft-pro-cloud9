import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SAMPLE_GRID_CORPUS } from '../src/data/sampleGridCorpus.ts';
import {
  fetchGridSeriesStateLive,
  GRID_OPEN_ACCESS_ENDPOINTS,
  GRID_SERIES_STATE_QUERY,
  parseGridPayload,
} from '../src/engine/gridAdapter.ts';

describe('GRID Series State Adapter & Validator', () => {
  it('ingests the full 12-series synthetic sample corpus cleanly with zero errors', () => {
    const res = parseGridPayload(SAMPLE_GRID_CORPUS, 'synthetic-sample');
    assert.equal(res.ok, true);
    assert.equal(res.errors.length, 0);
    assert.equal(res.series.length, 12);
    const totalGames = res.series.reduce((sum, s) => sum + s.games.length, 0);
    assert.ok(totalGames >= 28, `Expected >=28 games, got ${totalGames}`);
    assert.ok(res.series.every((s) => s.dataOrigin === 'synthetic-sample'));
  });

  it('parses official GraphQL wrapper { data: { seriesState } } from standalone sample file', () => {
    const raw = readFileSync(resolve('samples/sample_grid_series_state.json'), 'utf8');
    const res = parseGridPayload(raw, 'grid-json-upload');
    assert.equal(res.ok, true);
    assert.equal(res.series.length, 1);
    assert.equal(res.series[0]!.games.length, 3);
    assert.equal(res.series[0]!.games[0]!.draftActions.length, 20);
  });

  it('parses minimal raw GRID Series State JSON without macroTelemetry extension', () => {
    const minimal = {
      data: {
        seriesState: {
          id: 'grid-live-9991',
          format: 'bo1',
          games: [
            {
              id: 'g1',
              sequenceNumber: 1,
              finished: true,
              teams: [
                {
                  id: 't1',
                  name: 'Cloud9 Kia',
                  side: 'BLUE',
                  won: true,
                  netWorth: 62000,
                  structuresDestroyed: 9,
                  objectives: [
                    { type: 'slayDragon', completionCount: 3 },
                    { type: 'slayVoidgrub', completionCount: 5 },
                    { type: 'slayBaron', completionCount: 1 },
                  ],
                  players: [
                    { id: 'p1', name: 'Thanatos', character: { name: 'K\'Sante' }, kills: 4, deaths: 1, killAssistsGiven: 8, netWorth: 13000, unitKills: [{ unitName: 'minion', count: 240 }] },
                    { id: 'p2', name: 'Blaber', character: { name: 'Vi' }, kills: 5, deaths: 2, killAssistsGiven: 10, netWorth: 11800 },
                    { id: 'p3', name: 'Loki', character: { name: 'Orianna' }, kills: 6, deaths: 1, killAssistsGiven: 9, netWorth: 14100 },
                    { id: 'p4', name: 'Zven', character: { name: 'Varus' }, kills: 4, deaths: 1, killAssistsGiven: 7, netWorth: 14900 },
                    { id: 'p5', name: 'Vulcan', character: { name: 'Nautilus' }, kills: 1, deaths: 3, killAssistsGiven: 14, netWorth: 8200 },
                  ],
                },
                {
                  id: 't2',
                  name: 'Test Rival',
                  side: 'RED',
                  won: false,
                  netWorth: 54000,
                  structuresDestroyed: 3,
                  objectives: [{ type: 'slayDragon', completionCount: 1 }],
                  players: [
                    { id: 'r1', name: 'TopR', championName: 'Renekton', kills: 2, deaths: 4, assists: 2, money: 11000 },
                    { id: 'r2', name: 'JglR', championName: 'Sejuani', kills: 1, deaths: 4, assists: 5, money: 9800 },
                    { id: 'r3', name: 'MidR', championName: 'Ahri', kills: 3, deaths: 4, assists: 3, money: 11800 },
                    { id: 'r4', name: 'BotR', championName: 'Jinx', kills: 2, deaths: 4, assists: 3, money: 13200 },
                    { id: 'r5', name: 'SupR', championName: 'Rell', kills: 0, deaths: 4, assists: 6, money: 8200 },
                  ],
                },
              ],
            },
          ],
        },
      },
    };

    const res = parseGridPayload(minimal, 'grid-json-upload');
    assert.equal(res.ok, true);
    const game = res.series[0]!.games[0]!;
    assert.equal(game.blue.teamName, 'Cloud9 Kia');
    assert.equal(game.blue.voidgrubs, 5);
    assert.equal(game.blue.dragons, 3);
    assert.equal(game.blue.barons, 1);
    assert.equal(game.blue.towers, 9);
    assert.equal(game.blue.goldDiffEnd, 8000);
    assert.equal(game.red.goldDiffEnd, -8000);
    // Role inference without explicit role fields
    assert.deepEqual(
      game.blue.players.map((p) => p.role),
      ['TOP', 'JGL', 'MID', 'BOT', 'SUP']
    );
    assert.equal(game.blue.players[0]!.cs, 240);
    assert.equal(game.red.players[0]!.champion, 'Renekton');
    assert.equal(game.red.players[0]!.assists, 2);
  });

  it('rejects empty string input cleanly without throwing', () => {
    const res = parseGridPayload('   ');
    assert.equal(res.ok, false);
    assert.match(res.errors[0]!, /empty/i);
  });

  it('rejects syntactically malformed JSON cleanly', () => {
    const res = parseGridPayload('{ "data": { broken json');
    assert.equal(res.ok, false);
    assert.match(res.errors[0]!, /Invalid JSON/i);
  });

  it('surfaces GRID GraphQL error payloads accurately', () => {
    const res = parseGridPayload({ errors: [{ message: 'Unauthorized x-api-key' }] });
    assert.equal(res.ok, false);
    assert.match(res.errors[0]!, /Unauthorized x-api-key/);
  });

  it('rejects valid JSON that does not conform to GRID schema', () => {
    const res = parseGridPayload({ hello: 'world', count: 42 });
    assert.equal(res.ok, false);
    assert.match(res.errors[0]!, /GRID Series State schema/i);
  });

  it('rejects series with empty games array', () => {
    const res = parseGridPayload({ id: 'empty-1', games: [] });
    assert.equal(res.ok, false);
    assert.match(res.errors[0]!, /no games/i);
  });

  it('warns and skips games with fewer than 2 teams while keeping valid games', () => {
    const res = parseGridPayload({
      id: 'partial-1',
      games: [
        { id: 'bad-g', sequenceNumber: 1, finished: true, teams: [{ id: 'a', name: 'OnlyOne', players: [] }] },
        SAMPLE_GRID_CORPUS[0]!.games[0],
      ],
    });
    assert.equal(res.ok, true);
    assert.equal(res.series[0]!.games.length, 1);
    assert.equal(res.warnings.length, 1);
  });

  it('sorts draftActions by numeric sequenceNumber even if out-of-order strings', () => {
    const game = structuredClone(SAMPLE_GRID_CORPUS[0]!.games[0]!);
    game.draftActions = [
      { type: 'PICK', sequenceNumber: '2', drafter: { id: 'grid-team-c9', type: 'team' }, draftable: { id: 'c2', type: 'character', name: 'ahri' } },
      { type: 'BAN', sequenceNumber: '1', drafter: { id: 'grid-team-tl', type: 'team' }, draftable: { id: 'c1', type: 'character', name: 'skarner' } },
    ];
    const res = parseGridPayload({ id: 'order-test', games: [game] });
    assert.equal(res.ok, true);
    const acts = res.series[0]!.games[0]!.draftActions;
    assert.equal(acts[0]!.sequenceNumber, 1);
    assert.equal(acts[0]!.type, 'ban');
    assert.equal(acts[0]!.champion, 'Skarner');
    assert.equal(acts[1]!.sequenceNumber, 2);
    assert.equal(acts[1]!.champion, 'Ahri');
  });

  it('validates official GRID Open Access endpoint constants & query fields', () => {
    assert.equal(GRID_OPEN_ACCESS_ENDPOINTS.centralData, 'https://api-op.grid.gg/central-data/graphql');
    assert.equal(GRID_OPEN_ACCESS_ENDPOINTS.seriesState, 'https://api-op.grid.gg/live-data-feed/series-state/graphql');
    assert.equal(GRID_OPEN_ACCESS_ENDPOINTS.lolTitleId, '3');
    assert.match(GRID_SERIES_STATE_QUERY, /seriesState\(id: \$seriesId\)/);
    assert.match(GRID_SERIES_STATE_QUERY, /draftActions/);
  });

  it('fetchGridSeriesStateLive rejects empty seriesId or apiKey without making network calls', async () => {
    const r1 = await fetchGridSeriesStateLive('', 'key-123');
    assert.equal(r1.ok, false);
    assert.match(r1.errors[0]!, /Series ID/i);

    const r2 = await fetchGridSeriesStateLive('2629390', '   ');
    assert.equal(r2.ok, false);
    assert.match(r2.errors[0]!, /x-api-key/i);
  });

  it('fetchGridSeriesStateLive sends x-api-key header and parses mocked GraphQL response', async () => {
    let capturedHeader = '';
    const mockFetch = (async (_url: string | URL | Request, init?: RequestInit) => {
      capturedHeader = (init?.headers as Record<string, string>)['x-api-key'] ?? '';
      return new Response(JSON.stringify({ data: { seriesState: SAMPLE_GRID_CORPUS[0] } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }) as typeof fetch;

    const res = await fetchGridSeriesStateLive('sample-grid-2601', 'test-grid-key', undefined, mockFetch);
    assert.equal(capturedHeader, 'test-grid-key');
    assert.equal(res.ok, true);
    assert.equal(res.series[0]!.dataOrigin, 'synthetic-sample'); // preserves payload's explicit origin
  });

  it('fetchGridSeriesStateLive handles HTTP 401 and network errors gracefully', async () => {
    const err401 = (async () => new Response('Unauthorized', { status: 401, statusText: 'Unauthorized' })) as typeof fetch;
    const r1 = await fetchGridSeriesStateLive('1234', 'bad-key', undefined, err401);
    assert.equal(r1.ok, false);
    assert.match(r1.errors[0]!, /HTTP 401/);

    const netFail = (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch;
    const r2 = await fetchGridSeriesStateLive('1234', 'key', undefined, netFail);
    assert.equal(r2.ok, false);
    assert.match(r2.errors[0]!, /Network\/CORS/i);
  });
});
