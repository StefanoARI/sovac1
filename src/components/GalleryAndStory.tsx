import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, SOVAC_IMAGES } from '../data/sovacData';
import { ScrollReveal } from './ScrollMotion';

export function GalleryAndStory() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <>
      {/* Sovac vs Online Comparison & Seasonal Focus */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Why Sovac vs Online */}
            <ScrollReveal
              direction="left"
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-7"
            >
              <div>
                <p className="text-sm font-semibold text-[#0066B3]">
                  Perché scegliere Sovac invece del web
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
                  Sul web rischi di restare fermo 4 giorni. Da noi ritiri il pezzo giusto oggi stesso.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Comprare online sembra comodo finché non arriva il codice sbagliato per una variante
                  del tuo motore e l’auto resta sul ponte giorni interi. Da Sovac ci mandi la foto del
                  libretto su WhatsApp, verifichiamo il numero di telaio e ti diamo subito il ricambio
                  corretto. Se un articolo manca a scaffale, arriva in giornata (dalla mattina al
                  pomeriggio) o al massimo entro 1 giorno lavorativo.
                </p>
              </div>

              <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-lg font-bold text-[#061428]">Verifica telaio</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Nessun errore tra allestimenti e codici OEM grazie al controllo sul libretto.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#061428]">Mattina → Pomeriggio</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Anche i pezzi non subito a terra arrivano spesso già in mezza giornata.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#061428]">Sconti 30% – 40%</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Per i privati che tornano costruiamo un rapporto diretto con scontistiche dedicate.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Product Close-up Showcase */}
            <ScrollReveal
              direction="right"
              delay={0.08}
              className="flex flex-col justify-between gap-4 lg:col-span-5"
            >
              <motion.div
                whileHover={{ y: -3 }}
                className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-[#061428]"
              >
                <img
                  src={SOVAC_IMAGES.brakesTiming}
                  alt="Dischi freno ventilati, pastiglie, kit distribuzione e filtro olio primo impianto da Sovac"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover sm:h-60 lg:h-full lg:min-h-[220px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-sky-300">
                    Distribuzione · Freni · Filtrazione
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold">
                    Ricambi meccanici primo impianto sempre pronti al banco
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-[#061428]"
              >
                <img
                  src={SOVAC_IMAGES.batteryOilLed}
                  alt="Batterie auto Exide e Kyoto, lubrificanti sintetici Castrol e Wolf e lampade fari LED"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover sm:h-60 lg:h-full lg:min-h-[220px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-sky-300">
                    Stagionalità · Agosto, Pioggia &amp; Inverno
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold">
                    Batterie in agosto, spazzole per la pioggia, additivi e LED in inverno
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Uniform 4x2 Photo Gallery of the New Brembate Warehouse, Counter, Van & Products */}
      <section id="capannone" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066B3]">
                Anni ’60 – 2008 – Nuovo Capannone a Brembate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
                Uno sguardo dentro il nuovo magazzino su due piani e i nostri ricambi
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Le radici nascono negli anni ’60, il nome Sovac circola dagli anni ’70 e dal 2008
              guidiamo il banco con disponibilità e cordialità. Da un mese ti accogliamo nella nuova
              sede di Brembate con parcheggio privato proprio davanti alla porta.
            </p>
          </ScrollReveal>

          {/* Uniform 4-column x 2-row Grid: identical aspect-[4/3] framing & equal-height cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <motion.article
                key={photo.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-colors hover:border-[#0066B3] hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Ingrandisci immagine: ${photo.title}`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#061428] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061428]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#061428]/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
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

      {/* Interactive Lightbox Viewer for Gallery Photos */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#081b35] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Chiudi anteprima"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#061428]/80 text-white transition-colors hover:bg-[#0066B3]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-[#061428]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Immagine precedente"
                  className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#061428]/80 text-white transition-colors hover:bg-[#0066B3]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)}
                  aria-label="Immagine successiva"
                  className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#061428]/80 text-white transition-colors hover:bg-[#0066B3]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5 sm:px-6">
                <div>
                  <p className="text-xs font-medium text-sky-300">{activePhoto.tag}</p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{activePhoto.caption}</p>
                </div>
                <span className="font-mono-code text-xs text-slate-400 tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
