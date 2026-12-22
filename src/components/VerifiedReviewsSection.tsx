import { useEffect, useRef, useState } from 'react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, MapPin, ShieldCheck, Star } from 'lucide-react';
import { SOVAC_CONTACT } from '../data/sovacData';
import { hasExternalMediaConsent, subscribeConsentChange } from '../utils/consentManager';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

interface GoogleReviewItem {
  authorName: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  authorPhotoUrl?: string;
}

interface PlaceReviewsData {
  displayName: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  reviews: GoogleReviewItem[];
}

interface RawPlaceReview {
  authorAttribution?: {
    displayName?: string | null;
    photoURI?: string | null;
  } | null;
  rating?: number | null;
  relativePublishTimeDescription?: string | null;
  text?: string | null;
}

function PlacesReviewsLoader({
  onLoaded,
}: {
  onLoaded: (data: PlaceReviewsData | null) => void;
}) {
  const placesLibrary = useMapsLibrary('places');
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!placesLibrary || fetchedRef.current) return;
    fetchedRef.current = true;

    const load = async () => {
      try {
        const { places } = await placesLibrary.Place.searchByText({
          textQuery: 'Sovac + S.R.L. Capriate San Gervasio Brembate',
          fields: ['displayName', 'rating', 'userRatingCount', 'reviews', 'googleMapsURI'],
          language: 'it',
          region: 'IT',
          maxResultCount: 1,
        });
        const place = places?.[0];
        if (!place) {
          onLoaded(null);
          return;
        }
        const placeReviews = (place.reviews ?? []) as RawPlaceReview[];
        const rawReviews: GoogleReviewItem[] = placeReviews.slice(0, 6).map((rev) => ({
          authorName: rev.authorAttribution?.displayName || 'Cliente Google',
          rating: rev.rating ?? 5,
          relativeTimeDescription: rev.relativePublishTimeDescription || '',
          text: rev.text || '',
          authorPhotoUrl: rev.authorAttribution?.photoURI || undefined,
        }));
        onLoaded({
          displayName: place.displayName || 'Sovac + S.R.L.',
          rating: place.rating ?? undefined,
          userRatingCount: place.userRatingCount ?? undefined,
          googleMapsURI: place.googleMapsURI ?? undefined,
          reviews: rawReviews.filter((r: GoogleReviewItem) => r.text.trim().length > 0),
        });
      } catch {
        onLoaded(null);
      }
    };

    void load();
  }, [placesLibrary, onLoaded]);

  return null;
}

function StarRow({ count }: { count: number }) {
  const prefersReducedMotion = useReducedMotion();
  const rounded = Math.max(1, Math.min(5, Math.round(count)));

  return (
    <div
      role="img"
      className="flex items-center gap-0.5"
      aria-label={`Valutazione ${count} su 5 stelle`}
    >
      {Array.from({ length: 5 }).map((_, idx) => {
        const filled = idx < rounded;
        return (
          <motion.span
            key={idx}
            initial={prefersReducedMotion ? undefined : { opacity: 0.25, scale: 0.7 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              delay: prefersReducedMotion ? 0 : idx * 0.075,
              ease: PRECISION_EASE,
            }}
          >
            <Star
              className={`h-4 w-4 ${
                filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
              }`}
              aria-hidden="true"
            />
          </motion.span>
        );
      })}
    </div>
  );
}

export function VerifiedReviewsSection() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [placeData, setPlaceData] = useState<PlaceReviewsData | null>(null);
  const [mediaConsented, setMediaConsented] = useState<boolean>(() => hasExternalMediaConsent());

  useEffect(() => {
    return subscribeConsentChange((rec) => {
      setMediaConsented(Boolean(rec?.preferences.externalMedia));
    });
  }, []);

  const mapsLink = placeData?.googleMapsURI || SOVAC_CONTACT.googleMapsUrl;

  return (
    <section
      id="recensioni"
      aria-labelledby="recensioni-heading"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      {apiKey && mediaConsented && (
        <APIProvider apiKey={apiKey} language="it" region="IT">
          <PlacesReviewsLoader onLoaded={setPlaceData} />
        </APIProvider>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066B3]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Recensioni Verificate Google Maps
            </p>
            <h2
              id="recensioni-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl"
            >
              Cosa dicono di noi su Google Maps
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Le opinioni reali lasciate da officine, professionisti e automobilisti sulla nostra
              scheda ufficiale Google Maps.
            </p>
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-xl bg-[#061428] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#0066B3] active:scale-[0.98] lg:self-auto"
          >
            <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Apri scheda Google Maps</span>
            <ExternalLink
              className="h-4 w-4 text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </ScrollReveal>

        {placeData && placeData.reviews.length > 0 ? (
          <>
            {placeData.rating && (
              <div className="mt-8 inline-flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5">
                <span className="font-display text-2xl font-extrabold text-[#061428] tabular-nums">
                  {placeData.rating.toFixed(1)} / 5
                </span>
                <StarRow count={placeData.rating} />
                {placeData.userRatingCount && (
                  <span className="text-xs font-medium text-slate-600 tabular-nums">
                    Basato su {placeData.userRatingCount} recensioni verificate su Google
                  </span>
                )}
              </div>
            )}

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {placeData.reviews.map((rev, idx) => (
                <ScrollReveal key={`${rev.authorName}-${idx}`} delay={idx * 0.06}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <StarRow count={rev.rating} />
                        {rev.relativeTimeDescription && (
                          <span className="text-xs text-slate-500">
                            {rev.relativeTimeDescription}
                          </span>
                        )}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate-700">“{rev.text}”</p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-slate-200/80 pt-4">
                      {rev.authorPhotoUrl ? (
                        <img
                          src={rev.authorPhotoUrl}
                          alt={`Foto profilo di ${rev.authorName}`}
                          referrerPolicy="no-referrer"
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066B3]/10 font-display text-xs font-bold text-[#0066B3]"
                        >
                          {rev.authorName.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-bold text-[#061428]">{rev.authorName}</p>
                        <p className="text-[11px] text-slate-500">Recensione verificata Google</p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </>
        ) : (
          <ScrollReveal delay={0.08}>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Profilo Ufficiale Google Maps Verificato
                    </div>
                    <StarRow count={5} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#061428] sm:text-2xl">
                    Consulta le recensioni verificate direttamente su Google Maps
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Tutte le recensioni dei clienti di Sovac + S.r.l. sono pubbliche e verificabili
                    sulla nostra scheda ufficiale Google Maps, insieme a foto della sede e
                    indicazioni stradali aggiornate.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={SOVAC_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#005294] active:scale-[0.98]"
                  >
                    <Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden="true" />
                    <span>Leggi le recensioni</span>
                    <ExternalLink
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={SOVAC_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#061428] whitespace-nowrap transition-all duration-200 hover:border-[#0066B3] hover:text-[#0066B3] active:scale-[0.98]"
                  >
                    <span>Lascia una recensione</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
