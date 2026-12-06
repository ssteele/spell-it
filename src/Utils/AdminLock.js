const SESSION_KEY = 'state-admin-unlocked';

export function isAdminUnlocked() {
  return 'true' === sessionStorage.getItem(SESSION_KEY);
}

export function unlockAdminPages() {
  sessionStorage.setItem(SESSION_KEY, 'true');
}

// call when leaving the protected pages so the password is asked for again
export function lockAdminPages() {
  sessionStorage.removeItem(SESSION_KEY);
}
