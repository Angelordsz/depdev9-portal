import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  getStoredSession,
  loginUser,
  logoutUser,
  isStaff,
  isFocal,
  ROLES,
} from '../services/authService';

const AuthContext = createContext(null);

/**
 * The signed-in agency account.
 *
 * The session is restored synchronously from storage during the first
 * render, so protected routes never flash the sign-in page for a user who
 * is already signed in.
 *
 * All credential handling lives in authService, not here.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());
  const [signingIn, setSigningIn] = useState(false);

  const signIn = useCallback(async (credentials) => {
    setSigningIn(true);
    try {
      const account = await loginUser(credentials);
      setUser(account);
      return account;
    } finally {
      setSigningIn(false);
    }
  }, []);

  /**
   * Replaces the signed-in account after it edits its own details, so the
   * top bar and sidebar reflect a new logo or contact change at once
   * rather than only after the next sign-in.
   */
  const refreshAccount = useCallback((updated) => {
    setUser((current) => (current ? { ...current, ...updated } : current));
  }, []);

  const signOut = useCallback(async () => {
    await logoutUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      signingIn,
      signIn,
      signOut,
      refreshAccount,
      isAuthenticated: Boolean(user),
      isStaff: isStaff(user),
      isFocal: isFocal(user),
      isAdmin: user?.role === ROLES.ADMIN,
    }),
    [user, signingIn, signIn, signOut, refreshAccount]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return context;
}
