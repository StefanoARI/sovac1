import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Clock, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS, SOVAC_CONTACT } from '../data/sovacData';
import { getSovacOpeningStatus } from '../utils/openingHours';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

interface FAQSectionProps {
  onOpenWhatsAppModal: () => void;
}

export function FAQSection({ onOpenWhatsAppModal }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const openingStatus = getSovacOpeningStatus();

  return (
    <section id="faq" className="overflow-x-clip border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <ScrollReveal direction="left" className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#0066B3]">
                Orari &amp; Domande Frequenti
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
                Il tuo punto di riferimento tra Bergamo, Milano e Monza
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Siamo nella zona di <strong>Brembate (BG)</strong>, comodi da raggiungere dalla
                provincia di Bergamo, da Milano est e da tutta l’area di Monza e Brianza.
                Parcheggio privato fronte ingresso incluso.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0066B3]" aria-hidden="true" />
                <div className="w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#061428]">
                      Orari di apertura (incluso sabato mattina)
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        openingStatus.isOpen
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          openingStatus.isOpen ? 'bg-emerald-500' : 'bg-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      {openingStatus.label}
                    </span>
                  </div>

                  <dl className="mt-3 space-y-1.5 text-sm">
                    {SOVAC_CONTACT.hours.map((h) => {
                      const isTodayRow = h.days === openingStatus.currentRowKey;
                      return (
                        <div
                          key={h.days}
                          className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 transition-colors ${
                            isTodayRow
                              ? openingStatus.isOpen
                                ? 'bg-emerald-50/80 ring-1 ring-emerald-200'
                                : 'bg-sky-50/80 ring-1 ring-[#0066B3]/25'
                              : ''
                          }`}
                        >
                          <dt
                            className={`flex items-center gap-2 font-medium ${
                              isTodayRow ? 'text-[#061428] font-semibold' : 'text-slate-700'
                            }`}
                          >
                            <span>{h.days}</span>
                            {isTodayRow && (
                              <span className="rounded bg-[#0066B3]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#0066B3] uppercase">
                                Oggi
                              </span>
                            )}
                          </dt>
                          <dd
                            className={`font-mono-code text-xs tabular-nums ${
                              isTodayRow ? 'font-semibold text-[#061428]' : 'text-slate-600'
                            }`}
                          >
                            {h.time}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={onOpenWhatsAppModal}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-emerald-500 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp {SOVAC_CONTACT.whatsappDisplay}
                </button>
                <a
                  href={SOVAC_CONTACT.telHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#0066B3] hover:bg-slate-50 active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4 text-[#0066B3]" aria-hidden="true" />
                  Chiama {SOVAC_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="p-5 sm:p-6">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                    >
                      <div>
                        <span className="text-xs font-medium text-[#0066B3]">{item.category}</span>
                        <h3 className="mt-1 font-display text-base font-bold text-[#061428] sm:text-lg">
                          {item.question}
                        </h3>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: PRECISION_EASE }}
                        className="mt-1 shrink-0"
                      >
                        <ChevronDown
                          className={`h-5 w-5 ${isOpen ? 'text-[#0066B3]' : 'text-slate-500'}`}
                          aria-hidden="true"
                        />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion ? undefined : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion ? undefined : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.26,
                            ease: PRECISION_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm leading-relaxed text-slate-600">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
