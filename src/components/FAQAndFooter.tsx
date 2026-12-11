import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS, SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';
import { ScrollReveal } from './ScrollMotion';

interface FAQAndFooterProps {
  onOpenWhatsAppModal: () => void;
}

export function FAQAndFooter({ onOpenWhatsAppModal }: FAQAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Local SEO Territory & FAQ Section */}
      <section id="faq" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Local SEO & Opening Hours */}
            <ScrollReveal direction="left" className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-[#0066B3]">
                  Dove Siamo &amp; Domande Frequenti
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
                  Il tuo punto di riferimento tra Bergamo, Milano e Monza
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Siamo a <strong>Brembate (BG)</strong>, comodi da raggiungere dalla provincia di
                  Bergamo, da Milano est e da tutta l’area di Monza e Brianza. Parcheggio privato
                  fronte ingresso incluso.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0066B3]" />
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
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {SOVAC_CONTACT.whatsappDisplay}
                  </button>
                  <a
                    href={SOVAC_CONTACT.telHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50"
                  >
                    <Phone className="h-4 w-4 text-[#0066B3]" />
                    Chiama ora
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Interactive FAQ Accordion */}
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
                          <span className="text-xs font-medium text-[#0066B3]">
                            {item.category}
                          </span>
                          <h3 className="mt-1 font-display text-base font-bold text-[#061428] sm:text-lg">
                            {item.question}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0066B3]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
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

      {/* Quiet Legal & Contact Footer */}
      <footer className="border-t border-slate-800 bg-[#061428] py-14 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white px-2.5 py-1.5">
                  <img
                    src={SOVAC_IMAGES.logo}
                    alt="Sovac S.r.l."
                    referrerPolicy="no-referrer"
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <span className="font-display text-lg font-bold text-white">
                  {SOVAC_CONTACT.legalName}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Ricambi auto e veicoli commerciali leggeri a Brembate (BG). Al servizio di officine
                e privati tra Bergamo, Milano e Monza dal 2008, con una tradizione nata negli anni ’60.
              </p>
            </div>

            <div className="space-y-2.5 text-sm md:col-span-4">
              <p className="font-display text-sm font-bold text-white">Contatti Diretti</p>
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="h-4 w-4 text-sky-400" />
                {SOVAC_CONTACT.serviceArea}
              </p>
              <a
                href={`mailto:${SOVAC_CONTACT.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                {SOVAC_CONTACT.email}
              </a>
              <a
                href={SOVAC_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp Business: {SOVAC_CONTACT.whatsappDisplay}
              </a>
              <a
                href={SOVAC_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Instagram className="h-4 w-4 text-sky-400" />
                Instagram {SOVAC_CONTACT.instagramHandle}
              </a>
            </div>

            <div className="space-y-2 text-xs leading-relaxed text-slate-400 md:col-span-3">
              <p className="font-display text-sm font-bold text-white">Dati Societari</p>
              <p>{SOVAC_CONTACT.legalName}</p>
              <p>{SOVAC_CONTACT.legalNotes.piva}</p>
              <p>{SOVAC_CONTACT.legalNotes.rea}</p>
              <p>PEC: {SOVAC_CONTACT.legalNotes.pec}</p>
              <p className="pt-2 text-slate-500">Dominio ufficiale: {SOVAC_CONTACT.domain}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {SOVAC_CONTACT.legalName} — Tutti i diritti riservati.
            </p>
            <p>Privacy &amp; Cookie Policy · Brembate (BG)</p>
          </div>
        </div>
      </footer>
    </>
  );
}
