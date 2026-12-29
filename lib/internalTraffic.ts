// Marks a staff device as internal so its visits can be filtered out of GA4.
//
// Visit any page with ?internal=on once on each office/staff browser and
// phone; ?internal=off undoes it. The flag lives in localStorage, so it
// survives IP changes (mobile data, home Wi-Fi) that an IP-only GA4 rule
// would miss. Analytics.tsx then sends traffic_type=internal with every hit,
// which GA4's "Internal Traffic" data filter excludes once it is active.

export const INTERNAL_STORAGE_KEY = 'ceypall_internal'

/** Applies ?internal=on|off from the URL, if present. */
export function syncInternalFlagFromUrl(search: string): void {
  const value = new URLSearchParams(search).get('internal')
  try {
    if (value === 'on') localStorage.setItem(INTERNAL_STORAGE_KEY, '1')
    else if (value === 'off') localStorage.removeItem(INTERNAL_STORAGE_KEY)
  } catch {
    // Storage blocked (private mode etc.): nothing to remember.
  }
}

export function isInternalDevice(): boolean {
  try {
    return localStorage.getItem(INTERNAL_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}
