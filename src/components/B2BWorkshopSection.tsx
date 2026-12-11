import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle, Send, Truck } from 'lucide-react';
import { SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';
import { ScrollReveal } from './ScrollMotion';

export function B2BWorkshopSection() {
  const [workshopName, setWorkshopName] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
    setErrorMsg(null);
    setSubmitted(true);
  };

  const waB2BLink = `${SOVAC_CONTACT.whatsappHref}?text=${encodeURIComponent(
    `Salve Sovac, siamo l'officina "${workshopName || 'Nuova Officina'}" (P.IVA: ${
      vatNumber || '-'
    }, zona: ${city || 'BG/MI/MB'}). Vorremmo attivare la convenzione B2B con scontistica officine e consegna furgone.`
  )}`;

  return (
    <section id="officine-b2b" className="bg-[#061428] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Narrative + Unbranded Van Visual */}
          <ScrollReveal direction="left" className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-sky-400">
                Canale Dedicato Officine &amp; Meccanici
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Sconti fino al 50% e 3 consegne al giorno direttamente in officina
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                La maggior parte del nostro lavoro nasce al fianco dei meccanici tra Brembate,
                Bergamo, Milano e Monza. Con il nostro furgone effettuiamo circa 3 giri di consegna
                al giorno: ordini al mattino, monti il ricambio nel pomeriggio.
              </p>

              {/* Key B2B Metrics (Tabular Numerals, Zero Cards-Within-Cards) */}
              <div className="mt-8 grid grid-cols-3 gap-6 border-y border-white/15 py-6">
                <div>
                  <p className="font-display text-2xl font-bold text-sky-400 tabular-nums sm:text-3xl">
                    -50%
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Sconto listino officine</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    3 / giorno
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Giri consegna col furgone</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    12h – 24h
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Arrivo pezzi su ordinazione</p>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#0a1d37]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={SOVAC_IMAGES.deliveryVan}
                  alt="Furgone aziendale bianco Sovac per consegne rapide alle officine e parcheggio clienti a Brembate"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium text-sky-300">
                      Nuovo capannone · Brembate (BG)
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Furgone dedicato per consegne rapide alle officine e ~10 posti auto privati
                    </p>
                  </div>
                  <Truck className="h-6 w-6 shrink-0 text-sky-300" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right B2B Onboarding Form */}
          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl sm:p-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#061428]">
                    Richiesta convenzione registrata
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Grazie <strong>{workshopName}</strong>: il nostro banco ricambi verificherà la
                    zona di consegna ({city || 'Bergamo / Milano / Monza'}) per attivare il listino
                    officina. Vuoi accelerare subito? Invia i dati su WhatsApp Business.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={waB2BLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Conferma su WhatsApp (388 772 9140)
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Modifica dati
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0066B3]">
                      Modulo Convenzione Rivenditore
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#061428]">
                      Attiva la scontistica officina
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Compila i dati della tua autofficina per accedere alle condizioni dedicate e al
                      servizio consegne in giornata.
                    </p>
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
                    <div>
                      <label htmlFor="b2b-name" className="block text-xs font-semibold text-slate-700">
                        Ragione Sociale Officina *
                      </label>
                      <input
                        id="b2b-name"
                        type="text"
                        required
                        value={workshopName}
                        onChange={(e) => setWorkshopName(e.target.value)}
                        placeholder="Es. Autofficina Rossi S.n.c."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="b2b-vat" className="block text-xs font-semibold text-slate-700">
                        Partita IVA *
                      </label>
                      <input
                        id="b2b-vat"
                        type="text"
                        required
                        value={vatNumber}
                        onChange={(e) => setVatNumber(e.target.value)}
                        placeholder="Es. 01234567890"
                        className="font-mono-code mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="b2b-city" className="block text-xs font-semibold text-slate-700">
                        Comune e Provincia
                      </label>
                      <input
                        id="b2b-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Es. Brembate / Dalmine / Monza"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="b2b-phone" className="block text-xs font-semibold text-slate-700">
                        Telefono o WhatsApp *
                      </label>
                      <input
                        id="b2b-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Es. 333 123 4567"
                        className="font-mono-code mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="b2b-notes" className="block text-xs font-semibold text-slate-700">
                      Lavorazioni principali o necessità ricorrenti
                    </label>
                    <textarea
                      id="b2b-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Es. Distribuzioni, tagliandi multimarca, veicoli commerciali Ducato, ricambi clima..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066B3] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#005294]"
                    >
                      <Send className="h-4 w-4" />
                      Richiedi Listino Officine
                    </button>
                    <a
                      href={waB2BLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Scrivici subito su WhatsApp
                    </a>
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
