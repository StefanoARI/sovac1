import { FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2, MessageCircle, Phone, Send, Truck } from 'lucide-react';
import { SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';
import { AnimatedCounter, PRECISION_EASE, ScrollReveal } from './ScrollMotion';

type B2BCustomerKind = 'Officina Meccanica' | 'Flotta Aziendale' | 'Noleggio Mezzi';

export function B2BWorkshopSection() {
  const [customerKind, setCustomerKind] = useState<B2BCustomerKind>('Officina Meccanica');
  const [workshopName, setWorkshopName] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const vanRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: vanProgress } = useScroll({
    target: vanRef,
    offset: ['start end', 'end start'],
  });
  const vanPanY = useTransform(vanProgress, [0, 1], [-10, 12]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!workshopName.trim() || !vatNumber.trim() || !phone.trim()) {
      setErrorMsg('Compila Ragione Sociale, Partita IVA e numero di telefono/WhatsApp.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Inserisci un numero di telefono valido per essere ricontattato.');
      return;
    }
    if (!consent) {
      setErrorMsg('Conferma il consenso al trattamento dei dati per inviare la richiesta.');
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const waB2BLink = `${SOVAC_CONTACT.whatsappHref}?text=${encodeURIComponent(
    `Salve Sovac, siamo (${customerKind}) "${workshopName || 'Nuovo Partner'}" (P.IVA: ${
      vatNumber || '-'
    }, zona: ${city || 'BG/MI/MB'}). Vorremmo attivare la fornitura esterna con scontistiche dedicate e consegne furgone.`
  )}`;

  return (
    <section id="officine-b2b" className="overflow-x-clip bg-[#061428] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <ScrollReveal direction="left" className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-sky-400">
                Canale Dedicato Officine, Flotte Aziendali &amp; Noleggio Mezzi
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Scontistiche dedicate e 3 consegne al giorno per officine, flotte e noleggi
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Affianchiamo autoriparatori,{' '}
                <strong className="font-semibold text-white">
                  flotte aziendali e aziende di noleggio mezzi che necessitano di una fornitura
                  esterna
                </strong>{' '}
                continua tra Brembate, Bergamo, Milano e Monza. Con il nostro furgone effettuiamo
                circa 3 giri di consegna al giorno: ordini al mattino, ricevi il ricambio nel
                pomeriggio.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-y border-white/15 py-6">
                <div>
                  <p className="font-display text-xl font-bold text-sky-400 sm:text-2xl">
                    Dedicate
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Scontistiche B2B per officine, flotte e noleggi
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                    <AnimatedCounter to={3} suffix=" / giorno" duration={0.7} delay={0.1} />
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Giri consegna col furgone</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                    <AnimatedCounter to={12} suffix="h" duration={0.7} delay={0.15} /> –{' '}
                    <AnimatedCounter to={24} suffix="h" duration={0.8} delay={0.2} />
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Arrivo pezzi su ordinazione</p>
                </div>
              </div>
            </div>

            <div
              ref={vanRef}
              className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#0a1d37]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <motion.img
                  src={SOVAC_IMAGES.deliveryVan}
                  alt="Furgone aziendale Sovac parcheggiato fuori dalla sede di Brembate per le consegne a officine e flotte"
                  loading="lazy"
                  style={prefersReducedMotion ? undefined : { y: vanPanY, scale: 1.06 }}
                  className="h-full w-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium text-sky-300">
                      Nuovo capannone · Brembate (BG)
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Furgone dedicato per consegne rapide e fornitura esterna flotte
                    </p>
                  </div>
                  <Truck className="h-6 w-6 shrink-0 text-sky-300" aria-hidden="true" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-6">
            <div
              id="form-fornitura-b2b"
              className="scroll-mt-20 flex h-full flex-col justify-center rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl sm:p-8"
            >
              {submitted ? (
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: PRECISION_EASE }}
                  className="py-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#061428]">
                    Richiesta convenzione registrata
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Grazie <strong>{workshopName}</strong> ({customerKind}): il nostro banco ricambi
                    verificherà la zona di consegna ({city || 'Bergamo / Milano / Monza'}) per
                    attivare le scontistiche dedicate. Vuoi accelerare subito? Invia i dati su
                    WhatsApp Business o chiamaci al {SOVAC_CONTACT.phoneDisplay}.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={waB2BLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Conferma su WhatsApp ({SOVAC_CONTACT.whatsappDisplay})
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      Modifica dati
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0066B3]">
                      Modulo Convenzione B2B &amp; Fornitura Esterna
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#061428]">
                      Attiva le scontistiche dedicate
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Compila i dati della tua officina, flotta aziendale o società di noleggio per
                      accedere ai listini dedicati e alle consegne in giornata.
                    </p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700">
                      Tipologia attività *
                    </span>
                    <div className="mt-1.5 grid grid-cols-1 gap-1.5 rounded-xl bg-slate-100 p-1 sm:grid-cols-3">
                      {(
                        ['Officina Meccanica', 'Flotta Aziendale', 'Noleggio Mezzi'] as const
                      ).map((kind) => {
                        const active = customerKind === kind;
                        return (
                          <button
                            key={kind}
                            type="button"
                            onClick={() => setCustomerKind(kind)}
                            className={`relative cursor-pointer rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                              active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId={prefersReducedMotion ? undefined : 'b2b-kind-pill'}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.24,
                                  ease: PRECISION_EASE,
                                }}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-lg bg-[#061428] shadow-sm"
                              />
                            )}
                            <span className="relative z-10">{kind}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="group">
                      <label
                        htmlFor="b2b-name"
                        className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                      >
                        Ragione Sociale *
                      </label>
                      <input
                        id="b2b-name"
                        type="text"
                        required
                        value={workshopName}
                        onChange={(e) => setWorkshopName(e.target.value)}
                        placeholder="Es. Autofficina / Azienda S.r.l."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                      />
                    </div>
                    <div className="group">
                      <label
                        htmlFor="b2b-vat"
                        className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                      >
                        Partita IVA *
                      </label>
                      <input
                        id="b2b-vat"
                        type="text"
                        required
                        value={vatNumber}
                        onChange={(e) => setVatNumber(e.target.value)}
                        placeholder="Es. 01234567890"
                        className="font-mono-code mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="group">
                      <label
                        htmlFor="b2b-city"
                        className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                      >
                        Comune e Provincia
                      </label>
                      <input
                        id="b2b-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Es. Brembate / Dalmine / Monza"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                      />
                    </div>
                    <div className="group">
                      <label
                        htmlFor="b2b-phone"
                        className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                      >
                        Telefono o WhatsApp *
                      </label>
                      <input
                        id="b2b-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Es. 333 123 4567"
                        className="font-mono-code mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label
                      htmlFor="b2b-notes"
                      className="block text-xs font-semibold text-slate-700 transition-colors group-focus-within:text-[#0066B3]"
                    >
                      Parco mezzi, lavorazioni o necessità ricorrenti
                    </label>
                    <textarea
                      id="b2b-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Es. Fornitura esterna furgoni Ducato, flotta aziendale, tagliandi multimarca, distribuzioni..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-all duration-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/15 focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 transition-colors hover:border-slate-300">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-[#0066B3] focus:ring-[#0066B3]"
                    />
                    <span>
                      Acconsento al trattamento dei dati personali secondo la{' '}
                      <Link to="/privacy-policy" className="font-semibold text-[#0066B3] underline">
                        Privacy Policy
                      </Link>{' '}
                      per ricevere riscontro alla richiesta di fornitura B2B da SOVAC + S.R.L. *
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#005294] active:scale-[0.98]"
                    >
                      <Send
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      Richiedi Listino Dedicato
                    </button>
                    <div className="flex items-center gap-4">
                      <a
                        href={SOVAC_CONTACT.telHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061428] hover:text-[#0066B3]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0066B3]" aria-hidden="true" />
                        {SOVAC_CONTACT.phoneDisplay}
                      </a>
                      <a
                        href={waB2BLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
