import { TouchEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/sovacData';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

export function GalleryAndStory() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const goNext = () => {
    setSlideDirection(1);
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
  };

  const goPrev = () => {
    setSlideDirection(-1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <>
      {/* Uniform 4x2 Photo Gallery with Lightbox */}
      <section id="capannone" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066B3]">
                Dal 1978 · 2008 · Nuovo Capannone a Brembate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
                Uno sguardo dentro il nuovo magazzino su due piani e i nostri ricambi
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Presenti sul territorio dal 1978 e guidati dall’attuale gestione dal 2008, oggi ti
              accogliamo nella nuova sede di Brembate con parcheggio privato proprio davanti alla
              porta.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <motion.article
                key={photo.title}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.56,
                        delay: (idx % 4) * 0.06,
                        ease: PRECISION_EASE,
                      }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-all duration-250 hover:border-[#0066B3] hover:bg-white hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSlideDirection(1);
                    setLightboxIndex(idx);
                  }}
                  aria-label={`Ingrandisci immagine: ${photo.title}`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#061428] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover object-center ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-transform duration-700 ease-out group-hover:scale-[1.06]'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061428]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#061428]/80 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <div
                  className={`flex flex-1 flex-col p-5 ${
                    prefersReducedMotion
                      ? ''
                      : 'transition-transform duration-300 ease-out group-hover:-translate-y-0.5'
                  }`}
                >
                  <p className="text-xs font-medium text-[#0066B3]">{photo.tag}</p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#061428]">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{photo.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Viewer (ESC, Keyboard, Swipe Accessible) */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: PRECISION_EASE }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.97, opacity: 0, y: 6 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.26, ease: PRECISION_EASE }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#081b35] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Chiudi anteprima (ESC)"
                autoFocus
                className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#061428]/80 text-white transition-all duration-200 hover:scale-105 hover:bg-[#0066B3] active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[4/3] max-h-[70vh] w-full overflow-hidden bg-[#061428]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, x: slideDirection * 28 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, x: slideDirection * -28 }
                    }
                    transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: PRECISION_EASE }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Immagine precedente"
                  className="group absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#061428]/80 text-white transition-all duration-200 hover:bg-[#0066B3] active:scale-95"
                >
                  <ChevronLeft
                    className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Immagine successiva"
                  className="group absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#061428]/80 text-white transition-all duration-200 hover:bg-[#0066B3] active:scale-95"
                >
                  <ChevronRight
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5 sm:px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.title}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: PRECISION_EASE }}
                  >
                    <p className="text-xs font-medium text-sky-300">{activePhoto.tag}</p>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">{activePhoto.caption}</p>
                  </motion.div>
                </AnimatePresence>
                <span className="font-mono-code text-xs text-slate-400 tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length} · ESC o swipe
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
