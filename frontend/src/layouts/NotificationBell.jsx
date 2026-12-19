import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { getNotifications, markAllNotificationsRead } from '../services/adminService';
import { formatDateShort } from '../utils/format';
import './NotificationBell.css';

const ICONS = {
  approved: CheckCircle2,
  pending: FileText,
  submission: FileText,
  returned: RotateCcw,
  revision: AlertCircle,
  reminder: Clock,
};

/**
 * Notifications in the portal top bar.
 *
 * A disclosure button with a panel, rather than a live region: these arrive
 * while the user is working and should not interrupt what they are reading.
 * The unread count is in the button's accessible name, so a screen-reader
 * user hears it without opening the panel.
 */
export default function NotificationBell() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    let active = true;
    getNotifications().then((data) => {
      if (active) setItems(data);
    });
    return () => {
      active = false;
    };
  }, []);

  // Close on a click outside, or on Escape.
  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const unread = items.filter((item) => !item.read).length;

  const markAllRead = async () => {
    const updated = await markAllNotificationsRead();
    setItems(updated);
  };

  return (
    <div className="notify" ref={rootRef}>
      <button
        type="button"
        className="notify__button"
        aria-expanded={open}
        aria-controls="notification-panel"
        onClick={() => setOpen((value) => !value)}
        ref={buttonRef}
      >
        <Bell size={20} aria-hidden="true" />
        {unread > 0 ? (
          <span className="notify__count" aria-hidden="true">
            {unread}
          </span>
        ) : null}
        <span className="u-visually-hidden">
          Notifications
          {unread > 0 ? `, ${unread} unread` : ', none unread'}
        </span>
      </button>

      <div
        className="notify__panel"
        id="notification-panel"
        hidden={!open}
        role="group"
        aria-label="Notifications"
      >
        <div className="notify__head">
          <h2 className="notify__title">Notifications</h2>
          {unread > 0 ? (
            <button
              type="button"
              className="btn btn--link"
              onClick={markAllRead}
            >
              <span className="btn__label">Mark all as read</span>
            </button>
          ) : null}
        </div>

        {items.length === 0 ? (
          <p className="notify__empty">You have no notifications.</p>
        ) : (
          <ul className="notify__list">
            {items.map((item) => {
              const Icon = ICONS[item.type] || FileText;
              return (
                <li
                  className={`notify__item ${item.read ? '' : 'is-unread'}`.trim()}
                  key={item.id}
                >
                  <span
                    className={`notify__icon notify__icon--${item.type}`}
                    aria-hidden="true"
                  >
                    <Icon size={16} />
                  </span>
                  <span className="notify__body">
                    <span className="notify__item-title">
                      {item.title}
                      {!item.read ? (
                        <span className="u-visually-hidden"> (unread)</span>
                      ) : null}
                    </span>
                    <span className="notify__message">{item.message}</span>
                    <span className="notify__date">
                      {item.agency} &middot;{' '}
                      <time dateTime={item.date}>
                        {formatDateShort(item.date)}
                      </time>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
