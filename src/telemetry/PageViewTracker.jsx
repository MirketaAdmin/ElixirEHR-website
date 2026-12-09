import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackHit } from './track';

/** Counts one anonymous page view per route the visitor lands on (see track.js). Renders nothing. */
export default function PageViewTracker() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    // Only the first view carries the referring site; later views are moves within the site.
    trackHit('page_view', { path: pathname, referrer: first.current ? document.referrer : window.location.origin });
    first.current = false;
  }, [pathname]);
  return null;
}
