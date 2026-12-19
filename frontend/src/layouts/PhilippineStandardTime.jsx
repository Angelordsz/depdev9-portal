import { useEffect, useState } from 'react';

/**
 * Philippine Standard Time, as displayed on official government sites.
 *
 * The time zone is pinned to Asia/Manila rather than taken from the
 * visitor's machine, so the figure is correct for someone reading the site
 * from outside the country.
 *
 * Deliberately not an aria-live region: a value that changes every second
 * would be announced continuously by a screen reader. It is exposed as a
 * plain labelled value instead, and the ticking is purely visual.
 */
const FORMAT = {
  timeZone: 'Asia/Manila',
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
};

function manilaNow() {
  return new Intl.DateTimeFormat('en-PH', FORMAT).format(new Date());
}

export default function PhilippineStandardTime() {
  const [now, setNow] = useState(() => manilaNow());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(manilaNow()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="pst">
      <span className="pst__label">Philippine Standard Time:</span>{' '}
      <span className="pst__value">{now}</span>
    </p>
  );
}
