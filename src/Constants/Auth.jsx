// Password for the settings and report pages.
// Set VITE_ADMIN_PASSWORD in a .env file to override the default.
// Note: this runs in the browser, so it keeps kids out; it is not real security.
export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'letmein';
