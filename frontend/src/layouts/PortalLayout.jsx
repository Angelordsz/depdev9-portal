import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Building2,
  CheckSquare,
  ClipboardEdit,
  FileBarChart,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import seal from '../assets/logo-64.png';
import NotificationBell from './NotificationBell';
import { useAuth } from '../context/AuthContext';
import useRouteAnnouncer from '../hooks/useRouteAnnouncer';
import { portalNav } from '../data/navigation';
import { agency } from '../data/agency';
import { initials } from '../utils/format';
import './PortalLayout.css';

/** Icon names in the navigation data resolve to components here. */
const ICONS = {
  LayoutDashboard,
  CheckSquare,
  FileBarChart,
  ClipboardEdit,
  Users,
  Building2,
  Megaphone,
};

/**
 * Shell for the signed-in portal.
 *
 * The sidebar is filtered by role, so a focal person is never shown the
 * validation or administration entries. That is presentation only - the
 * routes themselves are guarded by ProtectedRoute, and the API will have
 * to enforce the same rules again server-side.
 */
export default function PortalLayout() {
  useRouteAnnouncer('main-content');

  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [navOpen, setNavOpen] = useState(false);
  const toggleRef = useRef(null);

  // Escape closes the mobile navigation and returns focus to its button.
  useEffect(() => {
    if (!navOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [navOpen]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  // Sections with no entries for this role are dropped entirely, so the
  // sidebar never shows an empty heading.
  const sections = portalNav
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.roles.includes(user.role)),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="portal">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <aside
        className={`portal-sidebar ${navOpen ? 'is-open' : ''}`.trim()}
        id="portal-navigation"
      >
        <div className="portal-sidebar__brand">
          <img src={seal} width="40" height="40" alt="" />
          <span>
            <span className="portal-sidebar__name">{agency.shortName}</span>
            <span className="portal-sidebar__sub">Monitoring Portal</span>
          </span>
        </div>

        <nav className="portal-sidebar__nav" aria-label="Portal">
          {sections.map((section) => (
            <div className="portal-sidebar__section" key={section.section}>
              <h2 className="portal-sidebar__heading">{section.section}</h2>
              <ul className="portal-sidebar__list">
                {section.items.map((item) => {
                  const Icon = ICONS[item.icon] || LayoutDashboard;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `portal-sidebar__link ${isActive ? 'is-active' : ''}`.trim()
                        }
                        onClick={() => setNavOpen(false)}
                      >
                        <Icon size={18} aria-hidden="true" />
                        {item.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="portal-sidebar__foot">
          <Link className="portal-sidebar__public" to="/">
            View public site
          </Link>
        </div>
      </aside>

      <div className="portal__body">
        <header className="portal-topbar">
          <button
            type="button"
            className="portal-topbar__toggle"
            aria-expanded={navOpen}
            aria-controls="portal-navigation"
            onClick={() => setNavOpen((open) => !open)}
            ref={toggleRef}
          >
            {navOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
            <span className="u-visually-hidden">
              {navOpen ? 'Close navigation' : 'Open navigation'}
            </span>
          </button>

          <div className="portal-topbar__account">
            {user.logo ? (
              <img
                className="portal-topbar__logo"
                src={user.logo}
                alt=""
                width="38"
                height="38"
              />
            ) : (
              <span className="portal-topbar__avatar" aria-hidden="true">
                {initials(user.agency)}
              </span>
            )}
            <span className="portal-topbar__details">
              <span className="portal-topbar__name">{user.agency}</span>
              <span className="portal-topbar__role">{user.role}</span>
            </span>
          </div>

          <NotificationBell />

          <NavLink
            to="/portal/account"
            className={({ isActive }) =>
              `portal-topbar__account-link ${isActive ? 'is-active' : ''}`.trim()
            }
          >
            <UserCog size={18} aria-hidden="true" />
            <span className="portal-topbar__account-text">My account</span>
          </NavLink>

          <button
            type="button"
            className="btn btn--subtle btn--sm"
            onClick={handleSignOut}
          >
            <span className="btn__icon" aria-hidden="true">
              <LogOut size={16} />
            </span>
            <span className="btn__label">Sign out</span>
          </button>
        </header>

        <main className="portal__main" id="main-content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      {/* Closes the drawer when the page behind it is tapped. Decorative:
          Escape and the toggle button both do the same thing. */}
      {navOpen ? (
        <div
          className="portal__scrim"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
