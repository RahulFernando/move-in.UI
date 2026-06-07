/* ── Token storage keys ───────────────────────────────────────────────────── */
const TOKEN_KEY = "movein_token";
const EXPIRES_AT_KEY = "movein_token_expires_at";
const MEMBER_KEY = "movein_member";

/* ── Persist ─────────────────────────────────────────────────────────────── */
export function saveSession(token, expiresAt, member) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(EXPIRES_AT_KEY, expiresAt);
  localStorage.setItem(MEMBER_KEY, JSON.stringify(member));
}

/* ── Read ────────────────────────────────────────────────────────────────── */
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getExpiresAt() {
  return localStorage.getItem(EXPIRES_AT_KEY);
}

export function getStoredMember() {
  try {
    const raw = localStorage.getItem(MEMBER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/* ── Clear ───────────────────────────────────────────────────────────────── */
export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EXPIRES_AT_KEY);
  localStorage.removeItem(MEMBER_KEY);
}

/* ── Expiry check ────────────────────────────────────────────────────────── */
/**
 * Returns true if the stored token is absent or has passed its expiry time.
 */
export function isSessionExpired() {
  const token = getToken();
  const expiresAt = getExpiresAt();

  if (!token || !expiresAt) return true;
  return Date.now() >= new Date(expiresAt).getTime();
}

/**
 * Returns the milliseconds remaining until the token expires.
 * Returns 0 if already expired.
 */
export function msUntilExpiry() {
  const expiresAt = getExpiresAt();
  if (!expiresAt) return 0;
  return Math.max(0, new Date(expiresAt).getTime() - Date.now());
}
