import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowRight, Camera, Car, Check, MessageCircle, Wrench } from 'lucide-react';
import { B2BWorkshopSection } from './components/B2BWorkshopSection';
import { BrandLogoWall } from './components/BrandLogoWall';
import { FAQAndFooter } from './components/FAQAndFooter';
import { FloatingContactButton } from './components/FloatingContactButton';
import { GalleryAndStory } from './components/GalleryAndStory';
import { LocationAndContactSection } from './components/LocationAndContactSection';
import { Navbar } from './components/Navbar';
import {
  ParallaxHeroVideo,
  ScrollProgressBar,
  ScrollReveal,
} from './components/ScrollMotion';
import { WhatsAppLibrettoModal } from './components/WhatsAppLibrettoConverter';
import {
  AudiencePath,
  PRODUCT_CATEGORIES,
  SOVAC_CONTACT,
  SOVAC_IMAGES,
} from './data/sovacData';

const PATH_CONTENT: Record<
  AudiencePath,
  {
    eyebrow: string;
    heading: string;
    summary: string;
    highlights: string[];
    ctaLabel: string;
  }
> = {
  tutti: {
    eyebrow: 'Scegli la tua navigazione · Brembate, Bergamo, Milano e Monza',
    heading: 'Un banco ricambi pensato per chi ripara e per chi guida ogni giorno',
    summary:
      'Dalla distribuzione complessa alla lampadina LED, offriamo ricambi primo impianto con la stessa qualità dei concessionari e la velocità del ritiro in giornata.',
    highlights: [
      '90% aftermarket primo impianto e ricambi originali in casi eccezionali',
      'Ricambi auto e veicoli commerciali leggeri (Fiat Ducato e furgoni)',
      'Pezzi su ordinazione in 1 giorno lavorativo, spesso dalla mattina al pomeriggio',
    ],
    ctaLabel: 'Verifica disponibilità col libretto',
  },
  privati: {
    eyebrow: 'Percorso Privati & Fai-da-te · Zero rischi, ritiro immediato',
    heading: 'Il ricambio esatto al primo colpo, senza aspettare 4 giorni un pacco sbagliato',
    summary:
      'Inviaci la foto del libretto su WhatsApp o passa direttamente nel nuovo capannone di Brembate: parcheggi davanti alla porta, carichi subito batterie, filtri, oli o accessori e torni a casa sicuro.',
    highlights: [
      'Scontistiche dedicate dal 30% al 40% per i clienti abituali al banco',
      'Parcheggio privato fronte ingresso (circa 10 posti) per caricare senza fatica',
      'Accessori auto: coprivolanti, pomelli, teli copriauto, profumi e spazzole',
    ],
    ctaLabel: 'Chiedi prezzo per la tua auto',
  },
  officine: {
    eyebrow: 'Percorso Officine & Meccanici · Partner B2B sul territorio',
    heading: 'Fino al 50% di sconto e 3 consegne al giorno direttamente sul ponte',
    summary:
      'La maggior parte delle officine tra Brembate, Bergamo, Milano e Monza lavora con noi per la precisione sui telai e la puntualità del furgone dedicato.',
    highlights: [
      'Listino professionale dedicato con sconti fino al 50% per officine',
      'Circa 3 giri di consegna al giorno con furgone dedicato in giornata',
      'Catalogo completo additivi Warm Up e gas/ricambi clima Refrigerant Italia',
    ],
    ctaLabel: 'Ordina ricambi su WhatsApp',
  },
};

export function App() {
  const [audiencePath, setAudiencePath] = useState<AudiencePath>('tutti');
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waPresetPart, setWaPresetPart] = useState('');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const openWhatsAppForPart = (partLabel = '') => {
    setWaPresetPart(partLabel);
    setWaModalOpen(true);
  };

  const activePathData = PATH_CONTENT[audiencePath];

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
        <ScrollProgressBar />

        {quotaExceeded && (
          <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-950 underline hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar onOpenWhatsAppModal={() => openWhatsAppForPart('')} />

        <main>
          {/* HERO SECTION — Dynamic Sports Car Background Video + Parallax */}
          <section className="relative overflow-hidden bg-[#061428] text-white">
            <ParallaxHeroVideo
              videoSrc={SOVAC_IMAGES.heroSportsVideo}
              posterSrc={SOVAC_IMAGES.heroSportsPoster}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
              <div className="grid items-stretch gap-10 lg:grid-cols-12">
                {/* Hero Left Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-center lg:col-span-7"
                >
                  <p className="text-sm font-medium text-sky-300">
                    Brembate (BG) · Bergamo, Milano e Monza · Dal 1960
                  </p>

                  <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-white text-balance drop-shadow-sm">
                    Sovac Ricambi Auto: il tuo ricambista per pezzi primo impianto, verifica su
                    WhatsApp e consegne rapide.
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                    Nel nuovo capannone di Brembate{' '}
                    <strong className="font-semibold text-white">Sovac S.r.l.</strong> affianca
                    privati e officine con competenza al banco dal 1960: mandaci la foto del
                    libretto, individuiamo il ricambio esatto per auto e furgoni e te lo prepariamo
                    con ritiro in giornata o consegna in officina.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => openWhatsAppForPart('Verifica ricambio con foto libretto')}
                      className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg transition-all hover:scale-[1.02] hover:bg-emerald-500"
                    >
                      <Camera className="h-4 w-4" />
                      Verifica il Pezzo con la Foto del Libretto
                    </button>

                    <a
                      href="#contatti-mappa"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#061428]/60 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all hover:bg-white/15"
                    >
                      Mappa &amp; Contatti
                      <ArrowRight className="h-4 w-4 text-sky-300" />
                    </a>
                  </div>
                  <p className="mt-3 text-xs text-slate-300">
                    Scatti una foto al libretto di circolazione su WhatsApp: ti diciamo subito codice
                    esatto, prezzo e orario di ritiro a Brembate.
                  </p>
                </motion.div>

                {/* Hero Right Warehouse Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/20 bg-[#0a1d37]/85 shadow-2xl">
                    <img
                      src={SOVAC_IMAGES.heroWarehouse}
                      alt="Nuovo capannone Sovac Ricambi Auto a Brembate organizzato su due piani con scorte immediate"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover lg:h-full"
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

              {/* Full-width 4-column Proof Strip below Hero Split */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4"
              >
                <div>
                  <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    Dal 1960
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Radici storiche e gestione attuale dal 2008
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-sky-400 tabular-nums sm:text-3xl">
                    90% OE
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Aftermarket primo impianto pari al concessionario
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    3 / giorno
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Consegne alle officine tra BG, MI e MB
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    ~10 posti
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Parcheggio privato davanti all’ingresso
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* DIFFERENTIATED NAVIGATION SECTION ("Scegli il tuo percorso") */}
          <section id="percorsi" className="bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-[#0066B3]">
                    Navigazione su misura · Privati &amp; Officine
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
                    Cosa stai cercando oggi?
                  </h2>
                </div>

                {/* Interactive Audience Switcher */}
                <div
                  role="tablist"
                  aria-label="Filtra esperienza per tipologia cliente"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={audiencePath === 'tutti'}
                    onClick={() => setAudiencePath('tutti')}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      audiencePath === 'tutti'
                        ? 'bg-[#061428] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Panoramica
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={audiencePath === 'privati'}
                    onClick={() => setAudiencePath('privati')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      audiencePath === 'privati'
                        ? 'bg-[#0066B3] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Car className="h-3.5 w-3.5" />
                    Sono un Privato
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={audiencePath === 'officine'}
                    onClick={() => setAudiencePath('officine')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      audiencePath === 'officine'
                        ? 'bg-[#0066B3] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    Sono un’Officina
                  </button>
                </div>
              </ScrollReveal>

              {/* Dynamic Selected Path Banner */}
              <ScrollReveal delay={0.08}>
                <motion.div
                  key={audiencePath}
                  initial={{ opacity: 0.5, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
                >
                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                      <p className="text-xs font-semibold text-[#0066B3]">
                        {activePathData.eyebrow}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#061428] text-balance">
                        {activePathData.heading}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {activePathData.summary}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {activePathData.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0066B3]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                      <button
                        type="button"
                        onClick={() => openWhatsAppForPart(activePathData.ctaLabel)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-500"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {activePathData.ctaLabel}
                      </button>
                      {audiencePath === 'officine' && (
                        <a
                          href="#officine-b2b"
                          className="text-xs font-semibold text-[#0066B3] hover:underline"
                        >
                          Vai al modulo convenzione -50% →
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>

              {/* Staggered Bento Catalog of 6 Core Categories */}
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {PRODUCT_CATEGORIES.map((cat, idx) => (
                  <motion.article
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#0066B3] hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono-code font-semibold text-[#0066B3]">
                          0{idx + 1}.
                        </span>
                        <span>
                          {cat.seasonTag
                            ? `${cat.seasonTag} · ${cat.availability}`
                            : cat.availability}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#061428]">
                        {cat.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">{cat.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-500 truncate">
                        {cat.brands}
                      </span>
                      <button
                        type="button"
                        onClick={() => openWhatsAppForPart(cat.title)}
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

          {/* PROMINENT INTERACTIVE GOOGLE MAP + DIRECT CONTACT FORM */}
          <LocationAndContactSection />

          {/* 22 PARTNER BRANDS SHOWCASE */}
          <BrandLogoWall onSelectBrandForWhatsApp={openWhatsAppForPart} />

          {/* WHY SOVAC VS ONLINE + EXPANDED WAREHOUSE & PRODUCT GALLERY */}
          <GalleryAndStory />

          {/* B2B WORKSHOPS & VAN DELIVERY */}
          <B2BWorkshopSection />

          {/* LOCAL SEO & FAQ + FOOTER */}
          <FAQAndFooter onOpenWhatsAppModal={() => openWhatsAppForPart('')} />
        </main>

        {/* Bottom-Right Floating Contact Button (WhatsApp + Call) */}
        <FloatingContactButton onOpenWhatsAppModal={() => openWhatsAppForPart('')} />

        {/* Interactive WhatsApp Foto Libretto Modal */}
        <WhatsAppLibrettoModal
          isOpen={waModalOpen}
          initialPart={waPresetPart}
          onClose={() => setWaModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
