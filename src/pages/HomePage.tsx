import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Camera, Phone } from 'lucide-react';
import { AudiencePathsSection } from '../components/AudiencePathsSection';
import { B2BWorkshopSection } from '../components/B2BWorkshopSection';
import { BrandLogoMarquee } from '../components/BrandLogoMarquee';
import { BrandLogoWall } from '../components/BrandLogoWall';
import { FAQSection } from '../components/FAQSection';
import { GalleryAndStory } from '../components/GalleryAndStory';
import { LocationAndContactSection } from '../components/LocationAndContactSection';
import { PageMeta } from '../components/PageMeta';
import {
  AnimatedCounter,
  PRECISION_EASE,
  ParallaxHeroVideo,
  ScrollReveal,
} from '../components/ScrollMotion';
import { VerifiedReviewsSection } from '../components/VerifiedReviewsSection';
import { WhySovacComparison } from '../components/WhySovacComparison';
import {
  PRODUCT_CATEGORIES,
  SOVAC_CONTACT,
  SOVAC_IMAGES,
  TIMELINE_STEPS,
} from '../data/sovacData';

interface HomePageProps {
  onOpenWhatsAppModal: (presetPart?: string) => void;
}

export function HomePage({ onOpenWhatsAppModal }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const warehouseParallaxY = useTransform(scrollY, [0, 600], [0, 18]);

  return (
    <>
      <PageMeta
        title="Sovac Ricambi Auto – Autoricambi a Brembate (BG) dal 1978"
        description="Sovac S.r.l., autoricambi a Brembate (BG) dal 1978 per privati, officine meccaniche, flotte aziendali e noleggio mezzi. Scontistiche dedicate, ricambi primo impianto e ritiro in giornata."
        path="/"
      />

      {/* 1. HERO SECTION — Clear Workshop Video + Precision Sequence (<1.1s) */}
      <section className="relative overflow-hidden bg-[#061428] text-white">
        <ParallaxHeroVideo
          videoSrc={SOVAC_IMAGES.heroWorkshopVideo}
          posterSrc={SOVAC_IMAGES.heroWorkshopPoster}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left Copy */}
            <div className="flex flex-col items-start lg:col-span-7">
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.42,
                  delay: prefersReducedMotion ? 0 : 0.04,
                  ease: PRECISION_EASE,
                }}
                className="inline-flex items-center rounded-full border border-sky-300/30 bg-[#061428]/60 px-3.5 py-1 text-xs font-semibold text-sky-300 backdrop-blur-xs"
              >
                Brembate (BG) · Bergamo, Milano e Monza · Dal 1978
              </motion.p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.85rem)] font-bold leading-[1.12] tracking-tight text-white text-balance drop-shadow-md">
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={prefersReducedMotion ? undefined : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.52,
                      delay: prefersReducedMotion ? 0 : 0.12,
                      ease: PRECISION_EASE,
                    }}
                    className="inline-block"
                  >
                    Sovac
                  </motion.span>
                </span>{' '}
                <span className="relative inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={prefersReducedMotion ? undefined : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.56,
                      delay: prefersReducedMotion ? 0 : 0.2,
                      ease: PRECISION_EASE,
                    }}
                    className="relative inline-block text-[#38BDF8]"
                  >
                    Ricambi Auto
                    {!prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ x: '-110%', opacity: 0.7 }}
                        animate={{ x: '130%', opacity: 0 }}
                        transition={{
                          duration: 0.75,
                          delay: 0.45,
                          ease: PRECISION_EASE,
                        }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                      />
                    )}
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.48,
                  delay: prefersReducedMotion ? 0 : 0.28,
                  ease: PRECISION_EASE,
                }}
                className="mt-5 max-w-xl text-base leading-relaxed text-slate-100 drop-shadow-xs sm:text-lg"
              >
                Nel nuovo capannone di Brembate{' '}
                <strong className="font-semibold text-white">Sovac S.r.l.</strong> affianca privati,
                officine, <strong className="font-semibold text-white">flotte aziendali</strong> e{' '}
                <strong className="font-semibold text-white">società di noleggio mezzi</strong> con
                competenza al banco dal 1978: mandaci la foto del libretto, individuiamo il ricambio
                esatto per auto e furgoni e lo prepariamo con scontistiche dedicate.
              </motion.p>

              {/* CTAs: immediately clickable from frame 0 */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.46,
                  delay: prefersReducedMotion ? 0 : 0.36,
                  ease: PRECISION_EASE,
                }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenWhatsAppModal('Verifica ricambio con foto libretto')}
                  className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg transition-all duration-200 hover:bg-emerald-500 hover:shadow-emerald-500/25 active:scale-[0.98]"
                >
                  <Camera
                    className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Verifica il Pezzo col Libretto</span>
                </button>

                <a
                  href={SOVAC_CONTACT.telHref}
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/30 bg-[#061428]/70 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-200 hover:border-sky-300/60 hover:bg-white/15 active:scale-[0.98]"
                >
                  <Phone
                    className="h-4 w-4 text-sky-300 transition-transform duration-200 group-hover:-rotate-12"
                    aria-hidden="true"
                  />
                  <span>Chiama {SOVAC_CONTACT.phoneDisplay}</span>
                </a>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.42,
                  delay: prefersReducedMotion ? 0 : 0.44,
                  ease: PRECISION_EASE,
                }}
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-200"
              >
                <span>Lun–Ven 08:30–12:00 / 14:00–18:30 · Sab 08:30–12:00</span>
                <Link
                  to="/#contatti-mappa"
                  className="group inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-white hover:underline"
                >
                  <span>Mappa &amp; Contatti</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </div>

            {/* Hero Right Warehouse Card — Clip-path reveal + slow zoom + light parallax */}
            <div className="lg:col-span-5">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? undefined
                    : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.72,
                  delay: prefersReducedMotion ? 0 : 0.16,
                  ease: PRECISION_EASE,
                }}
                className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/25 bg-[#0a1d37]/85 shadow-2xl"
              >
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: warehouseParallaxY }}
                  className="h-full w-full will-change-transform"
                >
                  <motion.img
                    src={SOVAC_IMAGES.heroWarehouse}
                    srcSet={`${SOVAC_IMAGES.heroWarehouse560} 560w, ${SOVAC_IMAGES.heroWarehouse} 960w`}
                    sizes="(max-width: 1024px) 92vw, 42vw"
                    width={960}
                    height={640}
                    fetchPriority="high"
                    decoding="async"
                    alt="Interno del magazzino Sovac Ricambi Auto a Brembate su due livelli con scaffali forniti e scala interna"
                    initial={prefersReducedMotion ? undefined : { scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 1.05,
                      delay: prefersReducedMotion ? 0 : 0.16,
                      ease: PRECISION_EASE,
                    }}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/92 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5">
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.42,
                      delay: prefersReducedMotion ? 0 : 0.56,
                      ease: PRECISION_EASE,
                    }}
                  >
                    <p className="text-xs font-medium text-sky-300">
                      Nuova Sede Operativa · Brembate
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      Magazzino su 2 piani &amp; ritiro rapido
                    </p>
                  </motion.div>

                  <motion.button
                    type="button"
                    onClick={() => onOpenWhatsAppModal('Verifica ricambio con foto libretto')}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.42,
                      delay: prefersReducedMotion ? 0 : 0.68,
                      ease: PRECISION_EASE,
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-400/35 bg-[#061428]/80 px-3 py-1.5 font-mono-code text-xs text-slate-100 backdrop-blur-sm transition-colors hover:border-emerald-400/70 hover:bg-[#061428]"
                  >
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      {!prefersReducedMotion && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      )}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span>WhatsApp: {SOVAC_CONTACT.whatsappDisplay}</span>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* 4-column Proof Strip with Animated Counters */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: prefersReducedMotion ? 0 : 0.48,
              ease: PRECISION_EASE,
            }}
            className="mt-12 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 text-center sm:text-left lg:grid-cols-4"
          >
            <div>
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                Dal <AnimatedCounter from={1950} to={1978} duration={0.85} delay={0.35} triggerOnMount />
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Esperienza storica e gestione attuale dal 2008
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-sky-300 tabular-nums sm:text-3xl">
                <AnimatedCounter to={90} suffix="% OE" duration={0.85} delay={0.42} triggerOnMount />
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Aftermarket primo impianto pari al concessionario
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                <AnimatedCounter to={3} suffix=" / giorno" duration={0.7} delay={0.48} triggerOnMount />
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Consegne a officine, flotte e noleggi tra BG, MI e MB
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                ~<AnimatedCounter to={10} suffix=" posti" duration={0.75} delay={0.54} triggerOnMount />
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Parcheggio privato davanti all’ingresso
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. DUE PERCORSI DEDICATI */}
      <AudiencePathsSection onOpenWhatsAppModal={onOpenWhatsAppModal} />

      {/* 3. MARQUEE MARCHI */}
      <BrandLogoMarquee onSelectBrandForWhatsApp={onOpenWhatsAppModal} />

      {/* 4. LE 6 AREE PRINCIPALI DI FORNITURA */}
      <section className="overflow-x-clip bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066B3]">
                Magazzino su 2 piani · Auto e Commerciali Leggeri
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
                Le 6 aree principali di fornitura
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <motion.article
                key={cat.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.56, delay: idx * 0.06, ease: PRECISION_EASE }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex min-w-0 w-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 transition-all duration-250 hover:border-[#0066B3] hover:bg-white hover:shadow-[0_14px_32px_-14px_rgba(0,102,179,0.22)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <motion.span
                      initial={prefersReducedMotion ? undefined : { color: '#94A3B8' }}
                      whileInView={prefersReducedMotion ? undefined : { color: '#0066B3' }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 + 0.15 }}
                      className="font-mono-code font-bold text-[#0066B3] shrink-0"
                    >
                      0{idx + 1}.
                    </motion.span>
                    {cat.seasonTag ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/70 bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0066B3] whitespace-nowrap shrink-0">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8] ${
                            prefersReducedMotion ? '' : 'animate-pulse'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{cat.seasonTag}</span>
                      </span>
                    ) : (
                      <span className="text-right text-[11px] leading-snug text-slate-500">
                        {cat.availability}
                      </span>
                    )}
                  </div>
                  {cat.seasonTag && (
                    <p className="mt-2 text-[11px] font-medium text-slate-500">
                      {cat.availability}
                    </p>
                  )}
                  <h3 className="mt-2 font-display text-xl font-bold text-[#061428] transition-colors group-hover:text-[#0066B3]">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{cat.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                </div>

                <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 pt-4">
                  <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-500">
                    {cat.brands}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenWhatsAppModal(cat.title)}
                    className="group/link inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0066B3] whitespace-nowrap shrink-0 hover:underline"
                  >
                    <span>Verifica col libretto</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GRIGLIA DEI 22 MARCHI CON FILTRI FLIP */}
      <BrandLogoWall onSelectBrandForWhatsApp={onOpenWhatsAppModal} />

      {/* 6. CONFRONTO ONLINE VS BANCO */}
      <WhySovacComparison />

      {/* 7. STORIA E TIMELINE DAL 1978 */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold text-[#0066B3]">Chi siamo · Dal 1978</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
              Una tradizione radicata sul territorio dal 1978
            </h2>
          </ScrollReveal>

          {/* Animated Precision Timeline Connector */}
          <div className="relative mb-6 hidden lg:block">
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: PRECISION_EASE }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0066B3] via-[#38BDF8] to-[#061428]"
              />
            </div>
            <div className="mt-[-7px] grid grid-cols-4 gap-5">
              {TIMELINE_STEPS.map((step, index) => (
                <div key={step.period} className="flex items-center">
                  <motion.span
                    initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.35,
                      delay: prefersReducedMotion ? 0 : index * 0.16 + 0.1,
                      ease: PRECISION_EASE,
                    }}
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full border-2 border-white bg-[#0066B3] shadow-sm ring-2 ring-[#0066B3]/25"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_STEPS.map((step, index) => (
              <motion.article
                key={step.period}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.55, delay: index * 0.12, ease: PRECISION_EASE }
                }
                className="flex h-full flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-[#0066B3]/40 hover:bg-white"
              >
                <div className="space-y-2.5">
                  <motion.span
                    initial={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: index * 0.12 + 0.1 }}
                    className="inline-block font-display text-2xl font-extrabold text-[#0066B3] tabular-nums"
                  >
                    {step.period}
                  </motion.span>
                  <h3 className="font-display text-lg font-bold text-[#061428]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>
                <div className="border-t border-slate-200 pt-3 text-xs font-medium text-slate-500 tabular-nums">
                  Tappa {index + 1} di {TIMELINE_STEPS.length}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GALLERIA CAPANNONE + LIGHTBOX */}
      <GalleryAndStory />

      {/* 9. OFFICINE, FLOTTE AZIENDALI & NOLEGGIO MEZZI (B2B) */}
      <B2BWorkshopSection />

      {/* 10. RECENSIONI VERIFICATE GOOGLE MAPS */}
      <VerifiedReviewsSection />

      {/* 11. MAPPA INTERATTIVA & MODULO CONTATTO */}
      <LocationAndContactSection />

      {/* 12. ORARI & DOMANDE FREQUENTI */}
      <FAQSection onOpenWhatsAppModal={() => onOpenWhatsAppModal('')} />
    </>
  );
}
