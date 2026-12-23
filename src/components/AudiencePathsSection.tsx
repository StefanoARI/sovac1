import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, MessageCircle, ParkingSquare, Wrench } from 'lucide-react';
import { SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

interface AudiencePathsSectionProps {
  onOpenWhatsAppModal: (presetPart?: string) => void;
}

const B2B_POINTS = [
  'Scontistiche dedicate e listini riservati ai professionisti, flotte e noleggi',
  'Consegna in giornata con circa 3 giri al giorno sul territorio',
  'Reperimento dei codici non a stock in 1 giorno lavorativo',
  'Contatto diretto al banco e verifica codice su telaio',
];

const PRIVATE_POINTS = [
  'Scontistiche dedicate per i clienti abituali al banco',
  'Consulenza dal vivo al banco: porti libretto o campione e trovi il pezzo giusto',
  'Ritiro immediato in giornata senza attese di corrieri né resi sbagliati',
  'Parcheggio privato da ~10 posti davanti all’ingresso per caricare subito',
  'Accessori esposti: coprivolanti, teli auto, profumi, pomelli e lampade LED',
];

function SequentialCheckItem({ text, index }: { text: string; index: number }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <li className="flex items-start gap-2.5 text-sm text-[#061428]">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0066B3]" aria-hidden="true" />
        <span>{text}</span>
      </li>
    );
  }

  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.07 + 0.12, ease: PRECISION_EASE }}
      className="flex items-start gap-2.5 text-sm text-[#061428]"
    >
      <motion.span
        initial={{ scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.3, delay: index * 0.07 + 0.15, ease: PRECISION_EASE }}
        className="mt-0.5 shrink-0"
      >
        <Check className="h-4 w-4 text-[#0066B3]" aria-hidden="true" />
      </motion.span>
      <span>{text}</span>
    </motion.li>
  );
}

export function AudiencePathsSection({ onOpenWhatsAppModal }: AudiencePathsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="percorsi" className="overflow-x-clip bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold text-[#0066B3]">
            Due percorsi dedicati · Brembate, Bergamo, Milano e Monza
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
            Un servizio pensato per chi lavora su auto e flotte e per chi guida ogni giorno
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Primary Card: Per le officine, flotte aziendali e noleggi */}
          <ScrollReveal direction="left" distance={24} duration={0.65} className="flex lg:col-span-7">
            <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
              <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
                <div className="flex flex-col justify-between space-y-6 p-7 sm:p-8 md:col-span-7">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0066B3] uppercase">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                      <span>Partner B2B · Fornitura Esterna</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#061428] sm:text-[26px]">
                      Per le officine, flotte aziendali e noleggi
                    </h3>

                    <p className="text-[15px] leading-relaxed text-slate-600">
                      Affianchiamo autoriparatori, meccanici,{' '}
                      <strong className="font-semibold text-[#061428]">
                        flotte aziendali e aziende di noleggio mezzi
                      </strong>{' '}
                      che cercano una fornitura esterna affidabile e rapida, su autovetture, furgoni
                      Fiat Ducato e veicoli commerciali.
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {B2B_POINTS.map((point, idx) => (
                        <SequentialCheckItem key={point} text={point} index={idx} />
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenWhatsAppModal('Richiesta fornitura B2B / Officina / Flotta')
                      }
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-emerald-500 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Richiedi listino su WhatsApp</span>
                    </button>
                    <Link
                      to="/#form-fornitura-b2b"
                      className="group/btn inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-[#061428] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#0066B3] hover:text-[#0066B3] active:scale-[0.98]"
                    >
                      <span>Attiva fornitura B2B</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="relative min-h-[220px] overflow-hidden bg-[#061428] md:col-span-5 md:min-h-full">
                  <img
                    src={SOVAC_IMAGES.counterHandover}
                    alt="Consegna diretta al banco Sovac di filtri Mann-Filter, Bosch e WIX verificati su telaio per officina e flotta aziendale"
                    width={960}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover object-center ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-transform duration-700 ease-out group-hover:scale-105'
                    }`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061428]/55 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Secondary Card: Per i privati */}
          <ScrollReveal
            direction="right"
            distance={24}
            delay={0.08}
            duration={0.65}
            className="flex lg:col-span-5"
          >
            <article className="flex w-full flex-col justify-between space-y-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                  <ParkingSquare className="h-4 w-4 text-[#0066B3]" aria-hidden="true" />
                  <span>Ritiro al banco a Brembate (BG)</span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#061428] sm:text-[26px]">
                  Per i privati
                </h3>

                <p className="text-[15px] leading-relaxed text-slate-600">
                  Passa direttamente a trovarci nel nuovo capannone di Brembate (BG): vedi di persona
                  accessori, lampade, batterie e oli, confronti il ricambio al banco con il nostro
                  staff e riparti subito con{' '}
                  <strong className="font-semibold text-[#061428]">
                    scontistiche dedicate per i clienti abituali al banco
                  </strong>
                  .
                </p>

                <ul className="space-y-2.5 pt-1">
                  {PRIVATE_POINTS.map((point, idx) => (
                    <SequentialCheckItem key={point} text={point} index={idx} />
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/#contatti-mappa"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#005294] active:scale-[0.98]"
                >
                  <span>Vieni a trovarci</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={SOVAC_CONTACT.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-[#061428] whitespace-nowrap transition-all duration-200 hover:border-[#0066B3] hover:text-[#0066B3] active:scale-[0.98]"
                >
                  <span>Chiama {SOVAC_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
