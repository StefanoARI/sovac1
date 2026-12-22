import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { SOVAC_CONTACT } from '../data/sovacData';
import {
  hasExternalMediaConsent,
  openCookiePreferences,
  subscribeConsentChange,
} from '../utils/consentManager';
import { getSovacOpeningStatus } from '../utils/openingHours';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

type ZoneId = 'brembate' | 'bergamo' | 'monza' | 'milano';

interface ZoneConfig {
  id: ZoneId;
  label: string;
  query: string;
  role: string;
  zoom: number;
  // Coordinates inside illustrated territory SVG (viewBox 640x360)
  svgPoint: { x: number; y: number };
}

const SERVICE_ZONES: ZoneConfig[] = [
  {
    id: 'brembate',
    label: 'Sede Brembate (BG)',
    query: 'Via Vittorio Veneto, 21, 24041 Brembate BG, Italia',
    role: 'Via Vittorio Veneto, 21 · Capannone & parcheggio',
    zoom: 14,
    svgPoint: { x: 350, y: 170 },
  },
  {
    id: 'bergamo',
    label: 'Bergamo e Provincia',
    query: 'Bergamo, Italia',
    role: 'Consegne furgone 3 volte al giorno',
    zoom: 12,
    svgPoint: { x: 470, y: 112 },
  },
  {
    id: 'monza',
    label: 'Monza e Brianza',
    query: 'Monza, Italia',
    role: 'Copertura officine, flotte e ritiro rapido',
    zoom: 12,
    svgPoint: { x: 225, y: 196 },
  },
  {
    id: 'milano',
    label: 'Milano e Hinterland',
    query: 'Milano, Italia',
    role: 'Consegne in giornata su ordinazione',
    zoom: 11,
    svgPoint: { x: 135, y: 265 },
  },
];

interface LatLngPoint {
  lat: number;
  lng: number;
}

interface ResolvedZone {
  id: ZoneId;
  label: string;
  role: string;
  formattedAddress: string;
  location: LatLngPoint;
  zoom: number;
}

const INITIAL_VIEWPORT_CENTER: LatLngPoint = {
  lat: 45.604664,
  lng: 9.552671,
};

function InnerSovacMap({
  activeZoneId,
  onSelectZone,
}: {
  activeZoneId: ZoneId;
  onSelectZone: (id: ZoneId) => void;
}) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [resolvedZones, setResolvedZones] = useState<Record<ZoneId, ResolvedZone> | null>(null);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [hqMarkerRef, hqMarker] = useAdvancedMarkerRef();

  const fetchedRef = useRef<boolean>(false);
  const inFlightRef = useRef<boolean>(false);

  useEffect(() => {
    if (!placesLibrary || fetchedRef.current || inFlightRef.current) return;
    inFlightRef.current = true;
    let cancelled = false;

    const loadZones = async () => {
      try {
        const results = await Promise.all(
          SERVICE_ZONES.map(async (zone) => {
            const { places } = await placesLibrary.Place.searchByText({
              textQuery: zone.query,
              fields: ['displayName', 'formattedAddress', 'location'],
              language: 'it',
              region: 'IT',
              maxResultCount: 1,
            });
            const place = places?.[0];
            if (place?.location) {
              return {
                id: zone.id,
                label: zone.label,
                role: zone.role,
                formattedAddress: place.formattedAddress || zone.query,
                location: {
                  lat: place.location.lat(),
                  lng: place.location.lng(),
                },
                zoom: zone.zoom,
              } as ResolvedZone;
            }
            return null;
          })
        );

        if (cancelled) return;
        const mapObj: Partial<Record<ZoneId, ResolvedZone>> = {};
        for (const item of results) {
          if (item) mapObj[item.id] = item;
        }
        if (Object.keys(mapObj).length > 0) {
          setResolvedZones(mapObj as Record<ZoneId, ResolvedZone>);
        }
        fetchedRef.current = true;
      } catch {
        fetchedRef.current = true;
      } finally {
        inFlightRef.current = false;
      }
    };

    void loadZones();

    return () => {
      cancelled = true;
    };
  }, [placesLibrary]);

  useEffect(() => {
    if (!map || !resolvedZones) return;
    const target = resolvedZones[activeZoneId];
    if (target) {
      map.panTo(target.location);
      map.setZoom(target.zoom);
    }
  }, [map, activeZoneId, resolvedZones]);

  const brembateZone = resolvedZones?.brembate;

  return (
    <>
      {brembateZone && (
        <AdvancedMarker
          ref={hqMarkerRef}
          position={brembateZone.location}
          title={brembateZone.label}
          onClick={() => {
            onSelectZone('brembate');
            setInfoOpen(true);
          }}
        >
          <Pin background="#0066B3" borderColor="#061428" glyphColor="#ffffff" scale={1.2} />
        </AdvancedMarker>
      )}

      {brembateZone && infoOpen && hqMarker && (
        <InfoWindow anchor={hqMarker} onCloseClick={() => setInfoOpen(false)}>
          <div className="max-w-[230px] p-1 text-slate-900">
            <p className="font-display text-sm font-bold text-[#061428]">
              Sovac S.r.l. — Ricambi Auto
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{brembateZone.formattedAddress}</p>
            <p className="mt-1.5 text-[11px] font-medium text-[#0066B3]">
              Lun–Ven 08:30–12:00 / 14:00–18:30 · Sab 08:30–12:00
            </p>
            <a
              href={SOVAC_CONTACT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
            >
              Indicazioni Google Maps →
            </a>
          </div>
        </InfoWindow>
      )}

      {resolvedZones &&
        (['bergamo', 'monza', 'milano'] as ZoneId[]).map((zId) => {
          const z = resolvedZones[zId];
          if (!z) return null;
          return (
            <AdvancedMarker
              key={z.id}
              position={z.location}
              title={z.label}
              onClick={() => onSelectZone(z.id)}
            >
              <Pin background="#0ea5e9" borderColor="#061428" glyphColor="#ffffff" scale={0.9} />
            </AdvancedMarker>
          );
        })}
    </>
  );
}

function IllustratedTerritoryMap({
  activeZone,
  onSelectZone,
}: {
  activeZone: ZoneId;
  onSelectZone: (id: ZoneId) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const hq = SERVICE_ZONES[0];
  const current = SERVICE_ZONES.find((z) => z.id === activeZone) ?? hq;

  const ctrlX = (hq.svgPoint.x + current.svgPoint.x) / 2;
  const ctrlY = Math.min(hq.svgPoint.y, current.svgPoint.y) - 34;
  const routePath = `M ${hq.svgPoint.x} ${hq.svgPoint.y} Q ${ctrlX} ${ctrlY} ${current.svgPoint.x} ${current.svgPoint.y}`;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#061428]">
      {/* Responsive map canvas: unobstructed full-width view on mobile, full-bleed on desktop */}
      <div className="relative h-[240px] w-full shrink-0 sm:absolute sm:inset-0 sm:h-full">
        <svg
          viewBox="55 55 490 250"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern id="sovac-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(148, 163, 184, 0.09)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="sovac-hq-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.28)" />
              <stop offset="100%" stopColor="rgba(6, 20, 40, 0)" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="640" height="360" fill="url(#sovac-grid)" />
          <circle cx={hq.svgPoint.x} cy={hq.svgPoint.y} r="130" fill="url(#sovac-hq-glow)" />

          {/* Subtle A4 highway corridor arc */}
          <path
            d="M 70 285 Q 250 205 540 96"
            fill="none"
            stroke="rgba(148, 163, 184, 0.18)"
            strokeWidth="2"
          />

          {/* Animated dashed route line from Brembate HQ to selected zone */}
          {activeZone !== 'brembate' && (
            <motion.path
              key={activeZone}
              d={routePath}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
              initial={
                prefersReducedMotion
                  ? { pathLength: 1, opacity: 0.9 }
                  : { pathLength: 0, opacity: 0 }
              }
              animate={{ pathLength: 1, opacity: 0.95 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: PRECISION_EASE }}
            />
          )}

          {/* Secondary zone pins */}
          {SERVICE_ZONES.filter((z) => z.id !== 'brembate').map((z) => {
            const selected = z.id === activeZone;
            return (
              <g
                key={z.id}
                className="cursor-pointer"
                onClick={() => onSelectZone(z.id)}
              >
                <circle
                  cx={z.svgPoint.x}
                  cy={z.svgPoint.y}
                  r={selected ? 18 : 12}
                  fill={selected ? 'rgba(56, 189, 248, 0.24)' : 'rgba(14, 165, 233, 0.12)'}
                />
                <circle
                  cx={z.svgPoint.x}
                  cy={z.svgPoint.y}
                  r={selected ? 7 : 5.5}
                  fill={selected ? '#38BDF8' : '#0066B3'}
                  stroke="#ffffff"
                  strokeWidth="1.75"
                />
                <text
                  x={z.svgPoint.x}
                  y={z.svgPoint.y - 14}
                  textAnchor="middle"
                  fill={selected ? '#ffffff' : '#cbd5e1'}
                  fontSize="12.5"
                  fontWeight={selected ? '700' : '600'}
                  fontFamily="DM Sans, sans-serif"
                >
                  {z.id === 'bergamo' ? 'Bergamo' : z.id === 'monza' ? 'Monza' : 'Milano'}
                </text>
              </g>
            );
          })}

          {/* Brembate HQ Pin with discrete blue pulse */}
          <g className="cursor-pointer" onClick={() => onSelectZone('brembate')}>
            {!prefersReducedMotion && (
              <motion.circle
                cx={hq.svgPoint.x}
                cy={hq.svgPoint.y}
                r={10}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                initial={{ r: 10, opacity: 0.7 }}
                animate={{ r: 28, opacity: 0 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
            <circle
              cx={hq.svgPoint.x}
              cy={hq.svgPoint.y}
              r="9"
              fill="#0066B3"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text
              x={hq.svgPoint.x}
              y={hq.svgPoint.y - 17}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              Sovac · Brembate (BG)
            </text>
          </g>
        </svg>
      </div>

      {/* Info overlay: sits cleanly below map on mobile so pins aren't covered, floats bottom-left on desktop */}
      <div className="relative z-10 flex flex-col items-stretch justify-between gap-3 border-t border-white/10 bg-[#071830] p-4 sm:mt-auto sm:flex-row sm:items-end sm:border-t-0 sm:bg-transparent sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: PRECISION_EASE }}
            className="rounded-xl border border-white/15 bg-[#061428]/90 px-4 py-3 backdrop-blur-md sm:max-w-sm"
          >
            <p className="text-[11px] font-semibold text-sky-300 uppercase tracking-wider">
              {current.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{current.role}</p>
            <p className="mt-1 text-xs text-slate-300">
              Parcheggio privato fronte ingresso (~10 posti) · Consegne 3 volte al giorno.
            </p>
          </motion.div>
        </AnimatePresence>

        <a
          href={SOVAC_CONTACT.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066B3] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#005294] active:scale-[0.98]"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Apri su Google Maps</span>
          <ExternalLink
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}

export function LocationAndContactSection() {
  const [activeZone, setActiveZone] = useState<ZoneId>('brembate');
  const [formRole, setFormRole] = useState<'Privato' | 'Professionista'>('Privato');
  const [senderName, setSenderName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [vehicleOrVat, setVehicleOrVat] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [mediaConsented, setMediaConsented] = useState<boolean>(() => hasExternalMediaConsent());

  useEffect(() => {
    return subscribeConsentChange((rec) => {
      setMediaConsented(Boolean(rec?.preferences.externalMedia));
    });
  }, []);

  const prefersReducedMotion = useReducedMotion();
  const openingStatus = getSovacOpeningStatus();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !contactInput.trim() || !message.trim()) {
      setErrorMsg('Compila Nome/Azienda, Telefono o Email e la richiesta.');
      return;
    }
    if (!consent) {
      setErrorMsg('Conferma il consenso al trattamento dei dati per inviare la richiesta.');
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const waDirectUrl = `${SOVAC_CONTACT.whatsappHref}?text=${encodeURIComponent(
    `Salve Sovac (${formRole}), sono ${senderName || 'un cliente'} (${
      contactInput || 'contatto diretto'
    }). Veicolo/P.IVA: ${vehicleOrVat || 'da verificare'}. Richiesta: ${
      message || 'Informazioni ricambi'
    }`
  )}`;

  return (
    <section
      id="contatti-mappa"
      className="overflow-x-clip border-y border-slate-200 bg-gradient-to-b from-[#061428] to-[#0a1d37] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold text-sky-400">
                Sede di Brembate (BG) &amp; Contatto Immediato
              </p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  openingStatus.isOpen
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/20 bg-white/10 text-slate-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    openingStatus.isOpen ? 'bg-emerald-400' : 'bg-slate-400'
                  }`}
                  aria-hidden="true"
                />
                {openingStatus.label} · {openingStatus.detail}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Dove siamo, dove consegniamo e come contattarci subito
            </h2>
          </div>
          <a
            href={SOVAC_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-white/20 active:scale-[0.98]"
          >
            <Navigation className="h-4 w-4 text-sky-300" aria-hidden="true" />
            Apri Navigatore Google Maps
            <ExternalLink
              className="h-3.5 w-3.5 text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </ScrollReveal>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <ScrollReveal
            direction="left"
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#081b35] shadow-2xl lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {SERVICE_ZONES.map((z) => {
                  const isActive = activeZone === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setActiveZone(z.id)}
                      className={`relative cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        isActive ? 'text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'map-zone-pill'}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.24,
                            ease: PRECISION_EASE,
                          }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-[#0066B3]"
                        />
                      )}
                      <span className="relative z-10">{z.label}</span>
                    </button>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeZone}
                  initial={prefersReducedMotion ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="text-xs text-sky-300"
                >
                  {SERVICE_ZONES.find((z) => z.id === activeZone)?.role}
                </motion.span>
              </AnimatePresence>
            </div>

            <div
              className={`relative w-full ${
                apiKey && mediaConsented
                  ? 'h-[380px] sm:h-[440px] lg:h-[480px]'
                  : 'min-h-[380px] sm:h-[440px] lg:h-[480px]'
              }`}
            >
              {apiKey && mediaConsented ? (
                <APIProvider apiKey={apiKey} language="it" region="IT">
                  <GoogleMap
                    defaultCenter={INITIAL_VIEWPORT_CENTER}
                    defaultZoom={12}
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    gestureHandling="greedy"
                    className="h-full w-full"
                  >
                    <InnerSovacMap activeZoneId={activeZone} onSelectZone={setActiveZone} />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="relative h-full w-full">
                  <IllustratedTerritoryMap activeZone={activeZone} onSelectZone={setActiveZone} />
                  {apiKey && !mediaConsented && (
                    <button
                      type="button"
                      onClick={openCookiePreferences}
                      className="absolute top-3 right-3 z-20 cursor-pointer rounded-lg border border-white/25 bg-[#061428]/90 px-3 py-1.5 text-[11px] font-semibold text-sky-300 backdrop-blur-sm transition-colors hover:bg-[#0066B3] hover:text-white"
                    >
                      Abilita mappa Google (Cookie)
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid gap-4 border-t border-white/10 bg-[#061428]/70 px-5 py-4 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Via Vittorio Veneto, 21 · Brembate (BG)
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    24041 · ~10 posti auto privati davanti all’ingresso
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Lun–Ven &amp; Sabato Mattina</p>
                  <p className="font-mono-code mt-0.5 text-[11px] text-slate-300 tabular-nums">
                    08:30–12:00 / 14:00–18:30 · Sab 08:30–12:00
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Chiama il Negozio</p>
                  <a
                    href={SOVAC_CONTACT.telHref}
                    className="font-mono-code mt-0.5 inline-block text-[11px] font-semibold text-sky-300 hover:underline tabular-nums"
                  >
                    {SOVAC_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-8 lg:col-span-5"
          >
            {submitted ? (
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: PRECISION_EASE }}
                className="my-auto py-8 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#061428]">
                  Messaggio pronto per il banco!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Grazie <strong>{senderName}</strong>, abbiamo preparato la tua richiesta ({formRole}
                  ). Per ricevere risposta immediata con disponibilità e prezzo, inviala subito su
                  WhatsApp o scrivici via email.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={waDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Invia subito su WhatsApp ({SOVAC_CONTACT.whatsappDisplay})
                  </a>
                  <a
                    href={`mailto:${SOVAC_CONTACT.email}?subject=${encodeURIComponent(
                      `Richiesta ${formRole} - ${senderName}`
                    )}&body=${encodeURIComponent(
                      `Contatto: ${contactInput}\nVeicolo/P.IVA: ${vehicleOrVat}\n\n${message}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <Mail className="h-4 w-4 text-[#0066B3]" aria-hidden="true" />
                    Invia via Email ({SOVAC_CONTACT.email})
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer text-xs font-semibold text-[#0066B3] hover:underline"
                  >
                    Invia un’altra richiesta
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex h-full flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#0066B3]">
                    Scrivici o Richiedi un Ricambio
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#061428]">
                    Contatto Rapido dal Banco
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Chiamaci al{' '}
                    <a
                      href={SOVAC_CONTACT.telHref}
                      className="font-mono-code font-semibold text-[#061428] hover:text-[#0066B3] hover:underline"
                    >
                      {SOVAC_CONTACT.phoneDisplay}
                    </a>{' '}
                    oppure scrivici via{' '}
                    <a
                      href={`mailto:${SOVAC_CONTACT.email}`}
                      className="font-medium text-[#0066B3] hover:underline"
                    >
                      {SOVAC_CONTACT.email}
                    </a>
                    .
                  </p>

                  <div className="mt-4 flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                    {(['Privato', 'Professionista'] as const).map((role) => {
                      const active = formRole === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setFormRole(role)}
                          className={`relative flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-200 ${
                            active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId={prefersReducedMotion ? undefined : 'contact-role-pill'}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.24,
                                ease: PRECISION_EASE,
                              }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-lg bg-[#061428] shadow-sm"
                            />
                          )}
                          <span className="relative z-10">
                            {role === 'Privato'
                              ? 'Privato / Info'
                              : 'Officina / Flotta / Noleggio'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-3.5">
                  <div className="group">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                    >
                      {formRole === 'Professionista'
                        ? 'Ragione Sociale / Referente *'
                        : 'Nome e Cognome *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={
                        formRole === 'Professionista'
                          ? 'Es. Officina / Flotta Bianchi S.r.l.'
                          : 'Es. Marco Verdi'
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div className="group">
                      <label
                        htmlFor="contact-info"
                        className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                      >
                        Telefono o Email *
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={contactInput}
                        onChange={(e) => setContactInput(e.target.value)}
                        placeholder="Es. 333 123 4567"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                      />
                    </div>
                    <div className="group">
                      <label
                        htmlFor="contact-vehicle"
                        className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                      >
                        {formRole === 'Professionista'
                          ? 'Partita IVA / Comune'
                          : 'Targa o Modello Auto'}
                      </label>
                      <input
                        id="contact-vehicle"
                        type="text"
                        value={vehicleOrVat}
                        onChange={(e) => setVehicleOrVat(e.target.value)}
                        placeholder={
                          formRole === 'Professionista'
                            ? 'Es. 01234567890 · Dalmine'
                            : 'Es. Fiat Ducato / AB123CD'
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                    >
                      Di quali ricambi o informazioni hai bisogno? *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Es. Disponibilità batteria Exide, kit distribuzione o fornitura esterna per flotta aziendale..."
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 transition-colors hover:border-slate-300">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-[#0066B3] focus:ring-[#0066B3]"
                    />
                    <span>
                      Acconsento al trattamento dei dati personali secondo la{' '}
                      <Link to="/privacy-policy" className="font-semibold text-[#0066B3] underline">
                        Privacy Policy
                      </Link>{' '}
                      per ricevere risposta da parte di SOVAC + S.R.L. *
                    </span>
                  </label>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="submit"
                    className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#005294] active:scale-[0.98]"
                  >
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    Invia Richiesta al Banco
                  </button>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <a
                      href={SOVAC_CONTACT.telHref}
                      className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-[#0066B3]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Chiama {SOVAC_CONTACT.phoneDisplay}
                    </a>
                    <a
                      href={waDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp {SOVAC_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
