/*
 * Anonymous usage counts for the site and Ask Fitz, sent to Application Insights (workspace-based,
 * so the rows land in the same Log Analytics workspace as the Fitz spend logs).
 *
 * What is recorded: an event name, a few fixed-vocabulary properties (outcome, page path, referrer
 * domain, device class, turn number) and timings. What is never recorded: anything a visitor types,
 * any answer, IP address, cookie, session token or user agent string. Nothing here can identify a
 * person, so it needs no cookie consent.
 *
 * Configured by APPLICATIONINSIGHTS_CONNECTION_STRING (an ingestion address, not a secret). When it
 * is unset every call is a no-op. A failed send is dropped: telemetry never changes what a visitor sees.
 */

export const TELEMETRY_TIMEOUT_MS = 1500;
const MAX_PROPERTY_LENGTH = 200;

/** Splits an Application Insights connection string into its ingestion endpoint and key, or null. */
export function parseConnectionString(value) {
  const parts = Object.fromEntries(String(value ?? '').split(';').map((pair) => pair.split('=')).filter(([key, val]) => key && val).map(([key, ...rest]) => [key.trim().toLowerCase(), rest.join('=').trim()]));
  const key = parts.instrumentationkey;
  if (!key || !/^[0-9a-f-]{36}$/i.test(key)) return null;
  const endpoint = (parts.ingestionendpoint || 'https://dc.services.visualstudio.com').replace(/\/+$/, '');
  if (!/^https:\/\//.test(endpoint)) return null;
  return { key, url: `${endpoint}/v2.1/track` };
}

const clean = (value) => String(value ?? '').replace(/[\r\n\t\0]/g, ' ').slice(0, MAX_PROPERTY_LENGTH);

/**
 * Returns `track(name, properties, measurements)`, which resolves once the event is sent, dropped or
 * timed out (never rejects). `fetchImpl` is only for tests.
 */
export function createTelemetry({ env = process.env, fetchImpl = fetch, now = () => new Date() } = {}) {
  const target = parseConnectionString(env.APPLICATIONINSIGHTS_CONNECTION_STRING);
  return async function track(name, properties = {}, measurements = {}) {
    if (!target) return false;
    const props = Object.fromEntries(Object.entries(properties).filter(([, value]) => value !== undefined && value !== null && value !== '').map(([key, value]) => [key, clean(value)]));
    const nums = Object.fromEntries(Object.entries(measurements).filter(([, value]) => Number.isFinite(value)));
    const envelope = { name: 'Microsoft.ApplicationInsights.Event', time: now().toISOString(), iKey: target.key, tags: { 'ai.cloud.role': 'elixir-site' }, data: { baseType: 'EventData', baseData: { ver: 2, name: clean(name), properties: props, measurements: nums } } };
    try {
      const response = await fetchImpl(target.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify([envelope]), signal: AbortSignal.timeout(TELEMETRY_TIMEOUT_MS) });
      return response.ok;
    } catch {
      return false;
    }
  };
}

/** "mobile", "desktop" or "bot" from a user agent; only the class is kept, never the string. */
export function deviceClass(userAgent) {
  const ua = String(userAgent ?? '');
  if (!ua || /bot|crawl|spider|slurp|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|node-fetch|axios|go-http|java\//i.test(ua)) return 'bot';
  return /mobi|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop';
}

/** The host of an external referrer ("direct" when absent, "internal" for this site), never the full URL. */
export function referrerDomain(value, siteHosts = ['elixirehr.com', 'www.elixirehr.com']) {
  try {
    const host = new URL(String(value)).hostname.toLowerCase().replace(/^www\./, '');
    if (!host) return 'direct';
    return siteHosts.some((site) => site.replace(/^www\./, '') === host) ? 'internal' : host.slice(0, 100);
  } catch {
    return 'direct';
  }
}

/** A site path with no query, fragment or anything after 200 characters; null when it is not a path. */
export function cleanPath(value) {
  const path = String(value ?? '').split(/[?#]/)[0];
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  return path.slice(0, MAX_PROPERTY_LENGTH).replace(/[^\w\-./~%]/g, '');
}
