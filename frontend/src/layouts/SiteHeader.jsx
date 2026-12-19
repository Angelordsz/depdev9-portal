import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, LogIn } from 'lucide-react';
import seal from '../assets/logo-160.png';
import foiSeal from '../assets/foi-seal.png';
import transparencySeal from '../assets/transparency-seal.png';
import bagongPilipinas from '../assets/bagong-pilipinas.svg';
import PhilippineStandardTime from './PhilippineStandardTime';
import { agency } from '../data/agency';
import { publicNav } from '../data/navigation';
import './SiteHeader.css';

/**
 * Official site header.
 *
 * Three bands, following the layout used across national government sites:
 *   1. a notice bar identifying this as an official government site,
 *      carrying Philippine Standard Time
 *   2. the masthead: department seal, the office wordmark, and the
 *      statutory emblems (Freedom of Information, Transparency Seal,
 *      Bagong Pilipinas)
 *   3. the main navigation
 *
 * Below 1024px the navigation collapses into a disclosure menu.
 */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  // The menu is closed by the navigation event itself (see onClick on the
  // links below) rather than by watching the location, which would close it
  // during render as a side effect of the route change.
  const closeMenu = () => setMenuOpen(false);

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="container container--header top-bar__inner">
          {/* Names this regional office specifically. It is not the national
              department portal, so the notice must not imply that it is. */}
          <p className="top-bar__notice">
            Official website of DEPDev {agency.officeName} &mdash; Zamboanga
            Peninsula
          </p>
          <div className="top-bar__aside">
            <PhilippineStandardTime />
            <span className="top-bar__divider" aria-hidden="true" />
            <Link className="top-bar__signin" to="/login">
              <LogIn size={14} aria-hidden="true" />
              Staff sign-in
            </Link>
          </div>
        </div>
      </div>

      <div className="masthead">
        <div className="container container--header masthead__inner">
          <Link className="masthead__identity" to="/">
            <img
              className="masthead__seal"
              src={seal}
              width="88"
              height="88"
              alt={`Official seal of the ${agency.name}`}
            />
            <span className="masthead__text">
              <span className="masthead__republic">
                Republic of the Philippines
              </span>
              <span className="masthead__name">
                Department of Economy, Planning, and Development
              </span>
              <span className="masthead__office">
                {agency.officeName} &middot; {agency.region}
              </span>
            </span>
          </Link>

          {/* Statutory emblems. The office name above already identifies the
              site, so these carry descriptive alt text and are not links
              until the official destinations are confirmed. */}
          <ul className="emblems">
            <li className="emblems__item">
              <img
                className="emblems__mark"
                src={foiSeal}
                width="88"
                height="88"
                alt="Freedom of Information Philippines"
              />
            </li>
            <li className="emblems__item">
              <img
                className="emblems__mark"
                src={transparencySeal}
                width="88"
                height="88"
                alt="Philippine Transparency Seal"
              />
            </li>
            <li className="emblems__item">
              <img
                className="emblems__mark emblems__mark--wide"
                src={bagongPilipinas}
                width="94"
                height="88"
                alt="Bagong Pilipinas"
              />
            </li>
          </ul>

          <button
            type="button"
            className="masthead__toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            ref={toggleRef}
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <nav
        className={`main-nav ${menuOpen ? 'is-open' : ''}`.trim()}
        id="main-navigation"
        aria-label="Main"
      >
        <div className="container container--header">
          <ul className="main-nav__list">
            {publicNav.map((item) => (
              <li className="main-nav__item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `main-nav__link ${isActive ? 'is-active' : ''}`.trim()
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="main-nav__item main-nav__item--signin">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `main-nav__link ${isActive ? 'is-active' : ''}`.trim()
                }
                onClick={closeMenu}
              >
                Staff sign-in
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
