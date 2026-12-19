import { Outlet } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import useRouteAnnouncer from '../hooks/useRouteAnnouncer';
import './PublicLayout.css';

/**
 * Shell for every public, unauthenticated page.
 *
 * The skip link is the first focusable element on the page, and #main-content
 * is the shared focus target used both by that link and by the route
 * announcer after a client-side navigation.
 */
export default function PublicLayout() {
  useRouteAnnouncer('main-content');

  return (
    <div className="public-layout">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader />

      <main className="public-layout__main" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  );
}
