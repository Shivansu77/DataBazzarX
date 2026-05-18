import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { getMe, login as apiLogin, logout as apiLogout, register as apiRegister } from '../api/auth';

/**
 * AuthContext — global authentication state.
 * Provides: user, token, isAuthenticated, isLoading, login, register, logout
 */
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(() => {
    try {
      const storedUser = localStorage.getItem('db_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setLoading] = useState(true);  // true while restoring session

  // ─── Restore session from localStorage on mount ──────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('db_token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    // Validate token by fetching current user profile
    getMe()
      .then(({ data }) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('db_token');
        localStorage.removeItem('db_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  // ─── Auth Actions ─────────────────────────────────────────────────────────

  const login = useCallback(async (credentials) => {
    const { data } = await apiLogin(credentials);
    localStorage.setItem('db_token', data.token);
    localStorage.setItem('db_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const { data } = await apiRegister(payload);
    localStorage.setItem('db_token', data.token);
    localStorage.setItem('db_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try { await apiLogout(); } catch (_) { /* still clear local state */ }
    localStorage.removeItem('db_token');
    localStorage.removeItem('db_user');
    setUser(null);
  }, []);

  // ─── Memoised context value (prevents unnecessary re-renders) ─────────────
  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    register,
    logout,
  }), [user, isLoading, login, register, logout]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
