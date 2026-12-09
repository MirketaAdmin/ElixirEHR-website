import { cleanPath, createTelemetry, deviceClass, referrerDomain } from './telemetry.mjs';

/*
 * POST /api/hit: the page's anonymous usage beacon (src/telemetry/track.js). One event per page view
 * and per Ask Fitz interaction, for every visitor, with no cookie and nothing that identifies a person.
 */

/** The events the page may send; anything else is refused. */
export const HIT_EVENTS = new Set(['page_view', 'fitz_open', 'fitz_book_call', 'fitz_demo_request']);
const MAX_BODY_LENGTH = 1000;
const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

export function createHitHandler({ track = createTelemetry() } = {}) {
  return async (body, context = {}) => {
    let value = body;
    // sendBeacon posts text/plain, which arrives as a string.
    if (typeof value === 'string') {
      if (value.length > MAX_BODY_LENGTH) return { status: 413, headers };
      try { value = JSON.parse(value); } catch { return { status: 400, headers }; }
    }
    if (!value || typeof value !== 'object' || JSON.stringify(value).length > MAX_BODY_LENGTH) return { status: 400, headers };
    const event = String(value.event ?? '');
    const page = cleanPath(value.path);
    if (!HIT_EVENTS.has(event) || !page) return { status: 400, headers };
    const device = deviceClass(context.headers?.['user-agent']);
    // Crawlers and monitors are answered but not counted.
    if (device !== 'bot') await track(event, { page, referrer: event === 'page_view' ? referrerDomain(value.referrer) : undefined, device });
    return { status: 204, headers };
  };
}
