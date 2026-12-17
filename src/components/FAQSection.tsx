import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Clock, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS, SOVAC_CONTACT } from '../data/sovacData';
import { ScrollReveal } from './ScrollMotion';

interface FAQSectionProps {
  onOpenWhatsAppModal: () => void;
}

export function FAQSection({ onOpenWhatsAppModal }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="faq" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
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
                  <h3 className="font-display text-base font-bold text-[#061428]">
                    Orari di apertura (incluso sabato mattina)
                  </h3>
                  <dl className="mt-3 space-y-2 text-sm">
                    {SOVAC_CONTACT.hours.map((h) => (
                      <div key={h.days} className="flex items-center justify-between gap-4">
                        <dt className="font-medium text-slate-700">{h.days}</dt>
                        <dd className="font-mono-code text-xs text-slate-600 tabular-nums">
                          {h.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={onOpenWhatsAppModal}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp {SOVAC_CONTACT.whatsappDisplay}
                </button>
                <a
                  href={SOVAC_CONTACT.telHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50"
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
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0066B3]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.22,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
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
