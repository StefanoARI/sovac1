import { FormEvent, useEffect, useRef, useState } from 'react';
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
import { ScrollReveal } from './ScrollMotion';

type ZoneId = 'brembate' | 'bergamo' | 'monza' | 'milano';

interface ZoneConfig {
  id: ZoneId;
  label: string;
  query: string;
  role: string;
  zoom: number;
}

const SERVICE_ZONES: ZoneConfig[] = [
  {
    id: 'brembate',
    label: 'Sede Brembate (BG)',
    query: 'Brembate, Bergamo, Italia',
    role: 'Sede operativa · Nuovo capannone & parcheggio',
    zoom: 13,
  },
  {
    id: 'bergamo',
    label: 'Bergamo e Provincia',
    query: 'Bergamo, Italia',
    role: 'Consegne furgone 3 volte al giorno',
    zoom: 12,
  },
  {
    id: 'monza',
    label: 'Monza e Brianza',
    query: 'Monza, Italia',
    role: 'Copertura officine, flotte e ritiro rapido',
    zoom: 12,
  },
  {
    id: 'milano',
    label: 'Milano e Hinterland',
    query: 'Milano, Italia',
    role: 'Consegne in giornata su ordinazione',
    zoom: 11,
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
  lat: 45.613532,
  lng: 9.548415,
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

export function LocationAndContactSection() {
  const [activeZone, setActiveZone] = useState<ZoneId>('brembate');
  const [formRole, setFormRole] = useState<'Privato' | 'Professionista'>('Privato');
  const [senderName, setSenderName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [vehicleOrVat, setVehicleOrVat] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !contactInput.trim() || !message.trim()) {
      setErrorMsg('Compila Nome/Azienda, Telefono o Email e la richiesta.');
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
      className="border-y border-slate-200 bg-gradient-to-b from-[#061428] to-[#0a1d37] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-400">
              Sede di Brembate (BG) &amp; Contatto Immediato
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Dove siamo, dove consegniamo e come contattarci subito
            </h2>
          </div>
          <a
            href={SOVAC_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/20"
          >
            <Navigation className="h-4 w-4 text-sky-300" aria-hidden="true" />
            Apri Navigatore Google Maps
            <ExternalLink className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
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
                      className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#0066B3] text-white'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {z.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-sky-300">
                {SERVICE_ZONES.find((z) => z.id === activeZone)?.role}
              </span>
            </div>

            <div className="relative h-[380px] w-full sm:h-[440px] lg:h-[480px]">
              {apiKey ? (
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
                <div className="flex h-full flex-col items-center justify-center bg-[#061428] p-6 text-center">
                  <MapPin className="h-9 w-9 text-sky-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    Sovac S.r.l. — Area Brembate (BG)
                  </p>
                  <p className="mt-1 max-w-sm text-xs text-slate-300">
                    Area servita: Brembate, Bergamo, Milano e Monza · Parcheggio privato fronte
                    ingresso (~10 posti).
                  </p>
                  <a
                    href={SOVAC_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0066B3] px-4 py-2 text-xs font-semibold text-white hover:bg-[#005294]"
                  >
                    Apri su Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="grid gap-4 border-t border-white/10 bg-[#061428]/70 px-5 py-4 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Nuovo Capannone Brembate</p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    ~10 posti auto privati davanti all’ingresso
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
              <div className="my-auto py-8 text-center">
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
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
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
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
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
              </div>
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
                    {(['Privato', 'Professionista'] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setFormRole(role)}
                        className={`flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                          formRole === role
                            ? 'bg-[#061428] text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {role === 'Privato'
                          ? 'Privato / Info'
                          : 'Officina / Flotta / Noleggio'}
                      </button>
                    ))}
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
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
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
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-info" className="block text-xs font-semibold text-slate-700">
                        Telefono o Email *
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={contactInput}
                        onChange={(e) => setContactInput(e.target.value)}
                        placeholder="Es. 333 123 4567"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-vehicle"
                        className="block text-xs font-semibold text-slate-700"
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
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-700">
                      Di quali ricambi o informazioni hai bisogno? *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Es. Disponibilità batteria Exide, kit distribuzione o fornitura esterna per flotta aziendale..."
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005294]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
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
