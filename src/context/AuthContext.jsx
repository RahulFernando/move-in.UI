import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  clearSession,
  getStoredMember,
  isSessionExpired,
  msUntilExpiry,
  saveSession,
} from "../utils/auth";

/* ── Context ─────────────────────────────────────────────────────────────── */
const AuthContext = createContext(null);

/* ── Provider ────────────────────────────────────────────────────────────── */
export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const expireTimerRef = useRef(null);

  const [member, setMember] = useState(() =>
    isSessionExpired() ? null : getStoredMember(),
  );

  const isAuthenticated = Boolean(member);

  /* ── Schedule automatic sign-out when the token expires ─────────────────── */
  const scheduleExpiry = useCallback(
    (delayMs) => {
      if (expireTimerRef.current) clearTimeout(expireTimerRef.current);

      expireTimerRef.current = setTimeout(() => {
        clearSession();
        setMember(null);
        // Navigate to home and force a full page reload so all state is reset
        navigate("/", { replace: true });
        window.location.reload();
      }, delayMs);
    },
    [navigate],
  );

  /* ── On mount: if a valid session exists, arm the expiry timer ───────────── */
  useEffect(() => {
    if (!isSessionExpired()) {
      const remaining = msUntilExpiry();
      if (remaining > 0) {
        scheduleExpiry(remaining);
      } else {
        // Already expired while the tab was closed
        clearSession();
        setMember(null);
      }
    }
  }, [scheduleExpiry]);

  /* ── Re-check expiry when the user returns to the tab ───────────────────── */
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && isSessionExpired()) {
        clearSession();
        setMember(null);
        navigate("/", { replace: true });
        window.location.reload();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [navigate]);

  /* ── Cleanup timer on unmount ────────────────────────────────────────────── */
  useEffect(() => {
    return () => {
      if (expireTimerRef.current) clearTimeout(expireTimerRef.current);
    };
  }, []);

  /* ── Public actions ──────────────────────────────────────────────────────── */
  const signIn = useCallback(
    ({ token, expiresAt, member: m }) => {
      saveSession(token, expiresAt, m);
      setMember(m);
      scheduleExpiry(msUntilExpiry());
    },
    [scheduleExpiry],
  );

  const signOut = useCallback(() => {
    if (expireTimerRef.current) clearTimeout(expireTimerRef.current);
    clearSession();
    setMember(null);
    navigate("/", { replace: true });
  }, [navigate]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, member, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ── Hook ────────────────────────────────────────────────────────────────── */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
