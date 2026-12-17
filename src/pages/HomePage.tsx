import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Camera, Phone } from 'lucide-react';
import { AudiencePathsSection } from '../components/AudiencePathsSection';
import { B2BWorkshopSection } from '../components/B2BWorkshopSection';
import { BrandLogoMarquee } from '../components/BrandLogoMarquee';
import { BrandLogoWall } from '../components/BrandLogoWall';
import { FAQSection } from '../components/FAQSection';
import { GalleryAndStory } from '../components/GalleryAndStory';
import { LocationAndContactSection } from '../components/LocationAndContactSection';
import { PageMeta } from '../components/PageMeta';
import { ParallaxHeroVideo, ScrollReveal } from '../components/ScrollMotion';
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

  return (
    <>
      <PageMeta
        title="Sovac Ricambi Auto – Autoricambi a Brembate (BG) dal 1978"
        description="Sovac S.r.l., autoricambi a Brembate (BG) dal 1978 per privati, officine meccaniche, flotte aziendali e noleggio mezzi. Scontistiche dedicate, ricambi primo impianto e ritiro in giornata."
        path="/"
      />

      {/* 1. HERO SECTION — Clear Workshop Video */}
      <section className="relative overflow-hidden bg-[#061428] text-white">
        <ParallaxHeroVideo
          videoSrc={SOVAC_IMAGES.heroWorkshopVideo}
          posterSrc={SOVAC_IMAGES.heroWorkshopPoster}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="inline-flex w-fit items-center rounded-full border border-sky-300/30 bg-[#061428]/55 px-3 py-1 text-xs font-semibold text-sky-300 backdrop-blur-xs">
                Brembate (BG) · Bergamo, Milano e Monza · Dal 1978
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white text-balance drop-shadow-md">
                Sovac Ricambi Auto
              </h1>

              <p className="mt-5 max-w-xl rounded-xl bg-[#061428]/45 p-3.5 text-base leading-relaxed text-slate-100 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:text-lg sm:backdrop-blur-none">
                Nel nuovo capannone di Brembate{' '}
                <strong className="font-semibold text-white">Sovac S.r.l.</strong> affianca privati,
                officine, <strong className="font-semibold text-white">flotte aziendali</strong> e{' '}
                <strong className="font-semibold text-white">società di noleggio mezzi</strong> con
                competenza al banco dal 1978: mandaci la foto del libretto, individuiamo il ricambio
                esatto per auto e furgoni e lo prepariamo con scontistiche dedicate.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenWhatsAppModal('Verifica ricambio con foto libretto')}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg transition-all hover:bg-emerald-500"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  Verifica il Pezzo col Libretto
                </button>

                <a
                  href={SOVAC_CONTACT.telHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-[#061428]/70 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Chiama {SOVAC_CONTACT.phoneDisplay}</span>
                </a>

                <Link
                  to="/#contatti-mappa"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#061428]/55 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <span>Mappa &amp; Contatti</span>
                  <ArrowRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3 text-xs text-slate-200 drop-shadow-xs">
                Orari: Lun–Ven 08:30–12:00 / 14:00–18:30 · Sabato 08:30–12:00 · Ritiro in giornata a
                Brembate.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: 18, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-5"
            >
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/25 bg-[#0a1d37]/85 shadow-2xl">
                <img
                  src={SOVAC_IMAGES.heroWarehouse}
                  alt="Nuovo capannone Sovac Ricambi Auto a Brembate organizzato su due piani con scorte pronte"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium text-sky-300">
                      Nuova Sede Operativa · Brembate
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      Magazzino su 2 piani &amp; ritiro rapido
                    </p>
                  </div>
                  <span className="font-mono-code text-xs text-slate-200">
                    WhatsApp: {SOVAC_CONTACT.whatsappDisplay}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-12 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 lg:grid-cols-4"
          >
            <div>
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                Dal 1978
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Esperienza storica e gestione attuale dal 2008
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-sky-300 tabular-nums sm:text-3xl">
                90% OE
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Aftermarket primo impianto pari al concessionario
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                3 / giorno
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Consegne a officine, flotte e noleggi tra BG, MI e MB
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                ~10 posti
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Parcheggio privato davanti all’ingresso
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. BOX PER OFFICINE, FLOTTE, NOLEGGI & PRIVATI (da sovac2 nel tema sovac1) */}
      <AudiencePathsSection onOpenWhatsAppModal={onOpenWhatsAppModal} />

      {/* 3. STRISCIA LOGHI ANIMATA CON LOGHI REALI GRIGI -> COLORATI AL MOUSE (da sovac2) */}
      <BrandLogoMarquee onSelectBrandForWhatsApp={onOpenWhatsAppModal} />

      {/* 4. CATEGORIE RICAMBI & PARETE 22 MARCHI */}
      <section className="bg-white py-16 sm:py-20">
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

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <motion.article
                key={cat.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-[#0066B3] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono-code font-semibold text-[#0066B3]">0{idx + 1}.</span>
                    <span>
                      {cat.seasonTag ? `${cat.seasonTag} · ${cat.availability}` : cat.availability}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#061428]">{cat.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{cat.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
                  <span className="truncate text-xs font-medium text-slate-500">{cat.brands}</span>
                  <button
                    type="button"
                    onClick={() => onOpenWhatsAppModal(cat.title)}
                    className="cursor-pointer text-xs font-semibold text-[#0066B3] whitespace-nowrap shrink-0 hover:underline"
                  >
                    Verifica col libretto →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <BrandLogoWall onSelectBrandForWhatsApp={onOpenWhatsAppModal} />

      {/* 5. BOX CONFRONTO: PERCHÉ SCEGLIERE L'AUTORICAMBI A BREMBATE INVECE DI COMPRARE ONLINE (da sovac2) */}
      <WhySovacComparison />

      {/* 6. TIMELINE STORIA DAL 1978 + GALLERIA CAPANNONE CON LIGHTBOX */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold text-[#0066B3]">Chi siamo · Dal 1978</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
              Una tradizione radicata sul territorio dal 1978
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_STEPS.map((step, index) => (
              <ScrollReveal key={step.period} delay={index * 0.06}>
                <article className="flex h-full flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="space-y-2.5">
                    <span className="inline-block font-display text-2xl font-extrabold text-[#0066B3] tabular-nums">
                      {step.period}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#061428]">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                  <div className="border-t border-slate-200 pt-3 text-xs font-medium text-slate-500 tabular-nums">
                    Tappa {index + 1} di {TIMELINE_STEPS.length}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <GalleryAndStory />

      {/* 7. OFFICINE, FLOTTE AZIENDALI & NOLEGGIO MEZZI (B2B) */}
      <B2BWorkshopSection />

      {/* 8. RECENSIONI VERIFICATE GOOGLE MAPS */}
      <VerifiedReviewsSection />

      {/* 9. MAPPA INTERATTIVA & MODULO CONTATTO */}
      <LocationAndContactSection />

      {/* 10. ORARI & DOMANDE FREQUENTI */}
      <FAQSection onOpenWhatsAppModal={() => onOpenWhatsAppModal('')} />
    </>
  );
}
