// Shared cookie-consent state. The choice is stored by ConsentBanner;
// Google tags read it through Consent Mode (layout.tsx), and scripts with no
// consent mode of their own (the Meta Pixel) check it here.

export const CONSENT_STORAGE_KEY = 'ceypall_consent'
/** Fired on window when the visitor taps Accept or Decline. */
export const CONSENT_EVENT = 'ceypall:consent'

export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) === 'granted'
  } catch {
    return false
  }
}
