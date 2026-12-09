import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanPath, createTelemetry, deviceClass, parseConnectionString, referrerDomain } from '../api/lib/telemetry.mjs';
import { chatOutcome, createChatHandler } from '../api/lib/chat-handler.mjs';
import { createHitHandler, HIT_EVENTS } from '../api/lib/hit-handler.mjs';

const KEY = '00000000-1111-2222-3333-444444444444';
const CONNECTION = `InstrumentationKey=${KEY};IngestionEndpoint=https://eastus2-3.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus2.livediagnostics.monitor.azure.com/`;
const ALLOW_ALL = { admit: () => ({ ok: true }), prove: async () => ({ ok: true }), issue: () => '' };
const DESKTOP = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';

// Mirrors track(): properties left undefined are not sent.
const recorder = () => { const events = []; const track = async (name, properties = {}, measurements = {}) => { events.push({ name, properties: Object.fromEntries(Object.entries(properties).filter(([, value]) => value !== undefined)), measurements }); return true; }; return { events, track }; };

test('connection string: endpoint and key parsed; anything malformed turns telemetry off', () => {
  assert.deepEqual(parseConnectionString(CONNECTION), { key: KEY, url: 'https://eastus2-3.in.applicationinsights.azure.com/v2.1/track' });
  assert.equal(parseConnectionString(`InstrumentationKey=${KEY}`).url, 'https://dc.services.visualstudio.com/v2.1/track');
  for (const bad of [undefined, '', 'InstrumentationKey=not-a-key', `InstrumentationKey=${KEY};IngestionEndpoint=http://insecure.example/`]) assert.equal(parseConnectionString(bad), null);
});

test('track is a no-op without configuration and never throws when the send fails', async () => {
  let calls = 0;
  assert.equal(await createTelemetry({ env: {}, fetchImpl: async () => { calls++; return new Response(null); } })('page_view'), false);
  assert.equal(calls, 0);
  assert.equal(await createTelemetry({ env: { APPLICATIONINSIGHTS_CONNECTION_STRING: CONNECTION }, fetchImpl: async () => { throw new Error('network down'); } })('page_view'), false);
});

test('track sends one Application Insights event envelope with cleaned properties', async () => {
  let sent;
  const track = createTelemetry({ env: { APPLICATIONINSIGHTS_CONNECTION_STRING: CONNECTION }, now: () => new Date('2026-12-09T20:00:00Z'), fetchImpl: async (url, options) => { sent = { url, body: JSON.parse(options.body) }; return new Response('{}', { status: 200 }); } });
  assert.equal(await track('fitz_chat', { outcome: 'answered', page: '/ehr/\nx', empty: '', missing: undefined }, { turn: 2, bad: Number.NaN }), true);
  assert.equal(sent.url, 'https://eastus2-3.in.applicationinsights.azure.com/v2.1/track');
  const [envelope] = sent.body;
  assert.equal(envelope.iKey, KEY);
  assert.equal(envelope.time, '2026-12-09T20:00:00.000Z');
  assert.equal(envelope.data.baseData.name, 'fitz_chat');
  assert.deepEqual(envelope.data.baseData.properties, { outcome: 'answered', page: '/ehr/ x' });
  assert.deepEqual(envelope.data.baseData.measurements, { turn: 2 });
});

test('helpers keep only a class, a domain or a bare path', () => {
  assert.equal(deviceClass(DESKTOP), 'desktop');
  assert.equal(deviceClass('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148'), 'mobile');
  for (const bot of ['', 'Googlebot/2.1', 'curl/8.4', 'Mozilla/5.0 HeadlessChrome/140']) assert.equal(deviceClass(bot), 'bot');
  assert.equal(referrerDomain('https://www.google.com/search?q=secret'), 'google.com');
  assert.equal(referrerDomain('https://www.elixirehr.com/ehr/'), 'internal');
  assert.equal(referrerDomain(''), 'direct');
  assert.equal(cleanPath('/contact-us/?email=a@b.com#top'), '/contact-us/');
  assert.equal(cleanPath('//evil.example/x'), null);
  assert.equal(cleanPath('https://evil.example/'), null);
});

test('chat outcomes use a fixed vocabulary', () => {
  assert.equal(chatOutcome({ status: 200 }), 'answered');
  assert.equal(chatOutcome({ status: 428, body: { code: 'HUMAN_CHECK', reason: 'pace' } }), 'human_check');
  assert.equal(chatOutcome({ status: 428, body: { code: 'HUMAN_CHECK', reason: 'failed' } }), 'human_check_failed');
  assert.equal(chatOutcome({ status: 429, body: { code: 'PLEASE_WAIT' } }), 'limited');
  assert.equal(chatOutcome({ status: 400, body: { code: 'INVALID_MESSAGE' } }), 'invalid');
  assert.equal(chatOutcome({ status: 503, body: { code: 'ASSISTANT_UNAVAILABLE' }, headers: { 'X-Assistant-Failed': 'timeout' } }), 'model_error');
  assert.equal(chatOutcome({ status: 503, body: { code: 'ASSISTANT_UNAVAILABLE' }, headers: {} }), 'unavailable');
});

test('every chat request is counted once, with no visitor text, address or session in the event', async () => {
  const { events, track } = recorder();
  const secret = 'My patient Jane Doe DOB 01/02/1980';
  const body = { messages: [{ role: 'user', content: secret }, { role: 'assistant', content: 'Hello' }, { role: 'user', content: secret }], qualification: {}, sourcePath: '/ehr-software/?utm=x', session: 'session-token-value' };
  const result = await createChatHandler({ track, humanCheck: ALLOW_ALL, env: {} })(body, { headers: { 'user-agent': DESKTOP, 'x-forwarded-for': '203.0.113.9' } });
  assert.equal(result.status, 503);
  assert.equal(events.length, 1);
  const [event] = events;
  assert.equal(event.name, 'fitz_chat');
  assert.deepEqual(event.properties, { outcome: 'unavailable', page: '/ehr-software/', device: 'desktop' });
  assert.equal(event.measurements.turn, 2);
  assert.ok(Number.isFinite(event.measurements.latencyMs));
  const serialized = JSON.stringify(events);
  for (const leak of ['Jane', '203.0.113.9', 'session-token-value', 'Hello', 'utm']) assert.ok(!serialized.includes(leak), leak);
});

test('a malformed chat body is still counted, without throwing', async () => {
  const { events, track } = recorder();
  const result = await createChatHandler({ track, humanCheck: ALLOW_ALL, env: { ASSISTANT_ENABLED: 'true' } })(null, {});
  assert.equal(result.status, 400);
  assert.deepEqual(events.map((event) => [event.name, event.properties.outcome, event.measurements.turn]), [['fitz_chat', 'invalid', 0]]);
});

test('hit endpoint: allowed events are counted; bots, unknown events and bad paths are not', async () => {
  const { events, track } = recorder();
  const hit = createHitHandler({ track });
  const ctx = { headers: { 'user-agent': DESKTOP } };
  assert.equal((await hit(JSON.stringify({ event: 'page_view', path: '/ehr-software/?q=1', referrer: 'https://www.linkedin.com/feed/' }), ctx)).status, 204);
  assert.equal((await hit({ event: 'fitz_open', path: '/' }, ctx)).status, 204);
  assert.equal((await hit({ event: 'page_view', path: '/' }, { headers: { 'user-agent': 'Googlebot/2.1' } })).status, 204);
  assert.equal((await hit({ event: 'chat_text', path: '/' }, ctx)).status, 400);
  assert.equal((await hit({ event: 'page_view', path: 'https://evil.example/' }, ctx)).status, 400);
  assert.equal((await hit('not json', ctx)).status, 400);
  assert.equal((await hit('x'.repeat(2000), ctx)).status, 413);
  assert.deepEqual(events, [
    { name: 'page_view', properties: { page: '/ehr-software/', referrer: 'linkedin.com', device: 'desktop' }, measurements: {} },
    { name: 'fitz_open', properties: { page: '/', device: 'desktop' }, measurements: {} },
  ]);
  assert.deepEqual([...HIT_EVENTS].sort(), ['fitz_book_call', 'fitz_demo_request', 'fitz_open', 'page_view']);
});
