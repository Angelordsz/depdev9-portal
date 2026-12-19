import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Guards the portal routes.
 *
 * An unauthenticated visitor is sent to sign in, and the page they asked
 * for is remembered so they land there afterwards rather than on a generic
 * home page.
 *
 * `roles` restricts a route further: a focal person who types the
 * validation URL is sent back to their own worklist rather than shown a
 * page they have no authority over.
 *
 * This is interface routing, not security. When the Laravel API exists the
 * server must enforce the same rules - a guard in the browser only decides
 * what is rendered, not what data may be fetched.
 */
export default function ProtectedRoute({ roles, children }) {
  const { user, isFocal } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={isFocal ? '/portal/encoding' : '/portal/validation'} replace />;
  }

  return children;
}
