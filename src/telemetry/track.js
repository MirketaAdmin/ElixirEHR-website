/*
 * Anonymous usage counts (api/lib/hit-handler.mjs). Every visitor's page views and Ask Fitz actions are
 * counted with no cookie and nothing that identifies them: the event name, the page path and, for a
 * page view, the referring site's domain. Only the production site sends them.
 *
 * Fitz actions also go to Google Analytics as events, which gtag sends only as the visitor's consent
 * choice allows (Google Consent Mode, see consent/consent.js).
 */

const PRODUCTION_HOSTS = new Set(['www.elixirehr.com', 'elixirehr.com']);

export function isProductionHost(hostname = typeof window === 'undefined' ? '' : window.location.hostname) {
  return PRODUCTION_HOSTS.has(hostname);
}

/** Sends one anonymous event to /api/hit; never throws and never delays the page. */
export function trackHit(event, { path = window.location.pathname, referrer } = {}) {
  if (typeof window === 'undefined' || !isProductionHost()) return false;
  try {
    const body = JSON.stringify({ event, path, ...(referrer !== undefined ? { referrer } : {}) });
    if (navigator.sendBeacon?.('/api/hit', new Blob([body], { type: 'text/plain' }))) return true;
    void fetch('/api/hit', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
    return true;
  } catch {
    return false;
  }
}

/** An Ask Fitz action: counted anonymously and sent to Google Analytics under consent mode. */
export function trackFitz(event, params = {}) {
  trackHit(event);
  try { window.gtag?.('event', event, { page_path: window.location.pathname, ...params }); } catch { /* analytics must never break the chat */ }
}
