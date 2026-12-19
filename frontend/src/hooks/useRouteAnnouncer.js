import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Moves focus to the main landmark after a route change.
 *
 * Without this, a keyboard or screen-reader user stays where they were in
 * the previous page's DOM after following a link, and the browser does not
 * reset scroll position on a client-side navigation.
 *
 * The very first render is skipped so focus is not stolen on page load.
 */
export default function useRouteAnnouncer(targetId = 'main-content') {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const target = document.getElementById(targetId);
    if (target) {
      target.focus({ preventScroll: true });
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, targetId]);
}
