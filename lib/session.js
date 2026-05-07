export const SESSION_KEY = 'ef_session';

export const ROLE_REDIRECTS = {
  Admin:  '/dashboard',
  Owner:  '/owner/dashboard',
  Tenant: '/tenant',
};

export const PORTAL_ROLES = {
  admin:  'Admin',
  owner:  'Owner',
  tenant: 'Tenant',
};

/** Retrieve the session object from localStorage. Returns null in SSR. */
export function getSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Persist the session object. */
export function setSession(user) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

/** Erase the session. */
export function clearSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
  // Also clear legacy keys so old sessions don't linger
  localStorage.removeItem('user');
  localStorage.removeItem('owner');
}

/** Return the correct dashboard URL for a given role. */
export function getRedirectPath(role) {
  return ROLE_REDIRECTS[role] || '/auth/login';
}
