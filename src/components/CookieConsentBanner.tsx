import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CONSENT_POLICY_VERSION,
  ConsentAction,
  StoredConsentRecord,
  getStoredConsent,
  saveConsentChoice,
  subscribeConsentChange,
  subscribeOpenCookiePreferences,
} from '../utils/consentManager';
import { PRECISION_EASE } from './ScrollMotion';

export function CookieConsentBanner() {
  const prefersReducedMotion = useReducedMotion();
  const [stored, setStored] = useState<StoredConsentRecord | null>(() => getStoredConsent());
  const [visible, setVisible] = useState<boolean>(() => getStoredConsent() === null);
  const [showDetails, setShowDetails] = useState(false);
  const [externalMedia, setExternalMedia] = useState<boolean>(
    () => getStoredConsent()?.preferences.externalMedia ?? false
  );
  const [analytics, setAnalytics] = useState<boolean>(
    () => getStoredConsent()?.preferences.analytics ?? false
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsubChange = subscribeConsentChange((rec) => {
      setStored(rec);
      if (rec) {
        setExternalMedia(rec.preferences.externalMedia);
        setAnalytics(rec.preferences.analytics);
      }
    });
    const unsubOpen = subscribeOpenCookiePreferences(() => {
      const current = getStoredConsent();
      setExternalMedia(current?.preferences.externalMedia ?? false);
      setAnalytics(current?.preferences.analytics ?? false);
      setShowDetails(true);
      setVisible(true);
    });
    return () => {
      unsubChange();
      unsubOpen();
    };
  }, []);

  const handleSave = async (
    action: ConsentAction,
    prefs: { externalMedia: boolean; analytics: boolean }
  ) => {
    setSaving(true);
    await saveConsentChoice(action, prefs);
    setSaving(false);
    setVisible(false);
    setShowDetails(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: PRECISION_EASE }}
          className="fixed inset-x-2.5 bottom-2.5 z-50 mx-auto max-h-[85dvh] max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-[0_24px_60px_-15px_rgba(6,20,40,0.38)] sm:inset-x-6 sm:bottom-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0066B3]/10 text-[#0066B3] sm:h-9 sm:w-9">
                <Cookie className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2
                  id="cookie-banner-title"
                  className="font-display text-sm font-bold text-[#061428] sm:text-lg"
                >
                  Preferenze sulla Privacy e Cookie
                </h2>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-600 sm:text-sm">
                  Usiamo cookie tecnici necessari e, previo consenso esplicito, servizi esterni
                  (Google Maps e Google Places). Puoi accettare, rifiutare i non necessari o
                  personalizzare. Leggi{' '}
                  <Link
                    to="/cookie-policy"
                    className="font-semibold text-[#0066B3] underline hover:text-[#005294]"
                  >
                    Cookie Policy
                  </Link>{' '}
                  e{' '}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-[#0066B3] underline hover:text-[#005294]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Close X = Continue with essential cookies only (per Garante Privacy 2021) */}
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('reject_all', { externalMedia: false, analytics: false })}
              aria-label="Chiudi mantenendo attivi solo i cookie necessari"
              title="Chiudi e mantieni solo i cookie necessari"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showDetails && (
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: PRECISION_EASE }}
                className="overflow-hidden"
              >
                <div className="mt-3.5 grid gap-2.5 border-t border-slate-200 pt-3.5 sm:mt-4 sm:grid-cols-3 sm:gap-3 sm:pt-4">
                  {/* Technical Necessary */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-[#061428]">
                        Tecnici &amp; Necessari
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Sempre attivi
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      Indispensabili per sicurezza, moduli e registrazione della scelta GDPR.
                    </p>
                  </div>

                  {/* External Media / Google Maps */}
                  <label className="flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-[#0066B3]/50 sm:p-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-bold text-[#061428]">
                          Mappe &amp; Servizi Esterni
                        </span>
                        <input
                          type="checkbox"
                          checked={externalMedia}
                          onChange={(e) => setExternalMedia(e.target.checked)}
                          className="h-4 w-4 cursor-pointer rounded border-slate-300 text-[#0066B3] focus:ring-[#0066B3]"
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        Abilita Google Maps interattiva e recensioni Google Places.
                      </p>
                    </div>
                  </label>

                  {/* Analytics */}
                  <label className="flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-[#0066B3]/50 sm:p-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-bold text-[#061428]">
                          Statistiche Tecniche
                        </span>
                        <input
                          type="checkbox"
                          checked={analytics}
                          onChange={(e) => setAnalytics(e.target.checked)}
                          className="h-4 w-4 cursor-pointer rounded border-slate-300 text-[#0066B3] focus:ring-[#0066B3]"
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        Misurazione aggregata delle prestazioni senza profilazione pubblicitaria.
                      </p>
                    </div>
                  </label>
                </div>

                {stored && (
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0066B3]" aria-hidden="true" />
                      ID consenso: <code className="font-mono-code">{stored.consentId}</code>
                    </span>
                    <span>Policy: {stored.policyVersion || CONSENT_POLICY_VERSION}</span>
                    <span>
                      Ultimo salvataggio:{' '}
                      {new Date(stored.updatedAt).toLocaleString('it-IT')}
                    </span>
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Responsive mobile-first button layout */}
          <div className="mt-3.5 flex flex-col gap-2 border-t border-slate-100 pt-3.5 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2.5 sm:pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDetails((s) => !s)}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0066B3] hover:text-[#0066B3] sm:flex-none sm:px-4"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showDetails ? 'Nascondi dettagli' : 'Personalizza'}</span>
              </button>

              {showDetails && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('custom', { externalMedia, analytics })}
                  className="flex-1 cursor-pointer rounded-xl border border-[#0066B3] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0066B3] transition-colors hover:bg-sky-50 active:scale-[0.98] sm:hidden"
                >
                  Salva scelte
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
              {/* Equal visual prominence between Reject & Accept per Garante Privacy */}
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('reject_all', { externalMedia: false, analytics: false })}
                className="cursor-pointer rounded-xl border border-slate-300 bg-slate-100 px-3 py-2.5 text-center text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-200 active:scale-[0.98] sm:px-4"
              >
                Rifiuta non necessari
              </button>

              {showDetails && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('custom', { externalMedia, analytics })}
                  className="hidden cursor-pointer rounded-xl border border-[#0066B3] bg-white px-4 py-2.5 text-xs font-semibold text-[#0066B3] transition-colors hover:bg-sky-50 active:scale-[0.98] sm:inline-flex"
                >
                  Salva preferenze
                </button>
              )}

              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('accept_all', { externalMedia: true, analytics: true })}
                className="cursor-pointer rounded-xl bg-[#0066B3] px-3 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#005294] active:scale-[0.98] sm:px-5"
              >
                Accetta tutti
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
