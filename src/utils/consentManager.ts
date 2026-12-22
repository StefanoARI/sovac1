export type ConsentAction = 'accept_all' | 'reject_all' | 'custom' | 'revoke';

export interface ConsentPreferences {
  necessary: true;
  externalMedia: boolean;
  analytics: boolean;
}

export interface StoredConsentRecord {
  consentId: string;
  action: ConsentAction;
  preferences: ConsentPreferences;
  policyVersion: string;
  updatedAt: string;
  persistedToDb: boolean;
}

export const CONSENT_POLICY_VERSION = '2026-12-v1';
const STORAGE_KEY = 'sovac_gdpr_consent_v1';
const CHANGE_EVENT = 'sovac-consent-changed';
const OPEN_PREFS_EVENT = 'sovac-open-cookie-prefs';

function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getStoredConsent(): StoredConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsentRecord>;
    if (!parsed.consentId || !parsed.preferences) return null;
    return {
      consentId: parsed.consentId,
      action: parsed.action || 'custom',
      preferences: {
        necessary: true,
        externalMedia: Boolean(parsed.preferences.externalMedia),
        analytics: Boolean(parsed.preferences.analytics),
      },
      policyVersion: parsed.policyVersion || CONSENT_POLICY_VERSION,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
      persistedToDb: Boolean(parsed.persistedToDb),
    };
  } catch {
    return null;
  }
}

export function hasExternalMediaConsent(): boolean {
  const current = getStoredConsent();
  return Boolean(current?.preferences.externalMedia);
}

export async function saveConsentChoice(
  action: ConsentAction,
  preferences: Omit<ConsentPreferences, 'necessary'>
): Promise<StoredConsentRecord> {
  const existing = getStoredConsent();
  const consentId = existing?.consentId || generateUuid();
  const nextRecord: StoredConsentRecord = {
    consentId,
    action,
    preferences: {
      necessary: true,
      externalMedia: preferences.externalMedia,
      analytics: preferences.analytics,
    },
    policyVersion: CONSENT_POLICY_VERSION,
    updatedAt: new Date().toISOString(),
    persistedToDb: false,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecord));
  } catch {
    // Storage restricted; keep in-memory state via event
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: nextRecord }));

  try {
    const res = await fetch('/api/consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        consentId,
        action,
        necessary: true,
        externalMedia: preferences.externalMedia,
        analytics: preferences.analytics,
        policyVersion: CONSENT_POLICY_VERSION,
        pageUrl: window.location.href,
      }),
    });

    if (res.ok) {
      const json = (await res.json()) as { persisted?: boolean };
      if (json.persisted) {
        nextRecord.persistedToDb = true;
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecord));
        } catch {
          // ignore
        }
        window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: nextRecord }));
      }
    }
  } catch {
    // Endpoint offline / local static preview: local consent record still applies
  }

  return nextRecord;
}

export function subscribeConsentChange(
  callback: (record: StoredConsentRecord | null) => void
): () => void {
  const handler = (e: Event) => {
    const custom = e as CustomEvent<StoredConsentRecord | null>;
    callback(custom.detail ?? getStoredConsent());
  };
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent(OPEN_PREFS_EVENT));
}

export function subscribeOpenCookiePreferences(callback: () => void): () => void {
  window.addEventListener(OPEN_PREFS_EVENT, callback);
  return () => window.removeEventListener(OPEN_PREFS_EVENT, callback);
}
